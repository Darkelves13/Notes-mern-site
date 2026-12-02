// importing external modules
import { Title, ActionIcon, Skeleton, Button } from "@mantine/core";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";

// importing internal packages
import noteService from "../sevices/noteService";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Dashboard({ debouncedInput }) {
  //initializing navigation
  const navigate = useNavigate();

  //initializing queryClient which will contain cached data
  const queryClient = useQueryClient();

  const [sortBy, setSortBy] = useState("date");

  // fetching all the notes from the database
  const {
    data: notes,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["notes", debouncedInput], // am unique name for fetched data
    queryFn: () => noteService.getAllNotes(debouncedInput), // the fucntion which will fetch all the data from the database
  });

  const htmlRemover = (title) => {
    if (!title) return "";
    const doc = new DOMParser().parseFromString(title, "text/html");
    return doc.body.textContent || "";
  };

  // forcing titles of notes to be a certain length
  const truncateText = (title, maxWidth) => {
    const updatedtitle = htmlRemover(title);
    if (updatedtitle) return updatedtitle.slice(0, maxWidth) + "...";

    return updatedtitle;
  };

  // Mutating data
  const deletionMutation = useMutation({
    mutationFn: noteService.deleteNote, // function that will delete that certain note from the database
    onSuccess: () => {
      // if that is deleted then tells tanstack to update the data and refetch them
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
    onError: (err) => {
      console.error(err);
      console.log("failed to delete the note");
    },
  });

  // function to send deletion request
  const handleDeletion = (id) => {
    if (window.confirm("Are you sure you want to delete this note??"))
      deletionMutation.mutate(id);
  };

  const pinMutation = useMutation({
    mutationFn: ({ id, isPinned }) => noteService.updateNote({ isPinned }, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  const handlePinning = (note) => {
    pinMutation.mutate({ id: note._id, isPinned: !note.isPinned });
  };

  // loading ui
  if (isLoading) {
    return (
      <div className="notes-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
          <Skeleton
            key={index}
            height={200}
            radius="md"
            className="notes-card"
          />
        ))}
      </div>
    );
  }

  // showing the error which has occured
  if (isError) {
    return (
      <h1 style={{ textAlign: "center", color: "red" }}>
        Oops! Something went wrong.
      </h1>
    );
  }

  // defining card animations
  const cardVarient = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const sortedNotes = notes?.slice().sort((a, b) => {
    // 1. PINS FIRST: If one is pinned and the other isn't, the pinned one wins!
    if (a.isPinned !== b.isPinned) {
      return a.isPinned ? -1 : 1;
    }

    // 2. If they are equal in priority (both pinned or both unpinned), apply the sorting!
    if (sortBy === "date") {
      // FIX: Changed the second one to 'a.updatedAt'
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    } else {
      // FIX: Added the 'e' to localeCompare
      return a.title.localeCompare(b.title);
    }
  });

  return (
    <div>
      {!sortedNotes || sortedNotes.length === 0 ? (
        <h1 style={{ textAlign: "center" }}>No notes have been found..</h1>
      ) : (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              top: 0,
              right: 25,
              position: "fixed",
              marginTop: 62,
              gap: 10,
              zIndex: 100,
            }}
          >
            <h4>Sort by</h4>
            <Button
              radius="md"
              color={sortBy === "date" ? "blue" : "grey"}
              h={30}
              onClick={() => setSortBy("date")}
            >
              date
            </Button>
            <Button
              radius="md"
              color={sortBy === "name" ? "blue" : "grey"}
              h={30}
              onClick={() => setSortBy("name")}
            >
              names
            </Button>
          </div>
          <div className="notes-grid">
            {sortedNotes.map((note, index) => (
              <motion.div
                key={note._id}
                className="notes-card"
                variants={cardVarient}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.25, delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="notes-header">
                  <div>
                    <Title order={3}>{truncateText(note.title, 12)}</Title>
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 5 }}
                  >
                    <ActionIcon
                      radius="md"
                      onClick={() => handlePinning(note)}
                      color={note.isPinned ? "red" : "gray"}
                      loading={
                        pinMutation.isPending &&
                        pinMutation.variables?.id === note._id
                      }
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="icon icon-tabler icons-tabler-outline icon-tabler-pin"
                      >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4" />
                        <path d="M9 15l-4.5 4.5" />
                        <path d="M14.5 4l5.5 5.5" />
                      </svg>
                    </ActionIcon>
                    {/* edit icon */}
                    <ActionIcon
                      radius="md"
                      onClick={() => navigate(`/edit/${note._id}`)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="icon icon-tabler icons-tabler-outline icon-tabler-edit"
                      >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1" />
                        <path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415" />
                        <path d="M16 5l3 3" />
                      </svg>
                    </ActionIcon>
                    {/* delete icon */}
                    <ActionIcon
                      color="red"
                      radius="md"
                      onClick={() => handleDeletion(note._id)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="icon icon-tabler icons-tabler-outline icon-tabler-trash"
                      >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M4 7l16 0" />
                        <path d="M10 11l0 6" />
                        <path d="M14 11l0 6" />
                        <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                        <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                      </svg>
                    </ActionIcon>
                  </div>
                </div>
                <p style={{ overflowWrap: "break-word", margin: 8 }}>
                  {truncateText(note.description, 270)}
                </p>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
