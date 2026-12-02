// importing external package
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Textarea, Button } from "@mantine/core";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RichTextEditor, Link } from "@mantine/tiptap";
import { useEditor } from "@tiptap/react";
import Highlight from "@tiptap/extension-highlight";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import Superscript from "@tiptap/extension-superscript";
import SubScript from "@tiptap/extension-subscript";

// importing internal package
import noteService from "../sevices/noteService";

// funtion to create a note
export default function AddNote({ setActiveTab }) {
  // states for title and description
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  //Initializing navigation
  const navigate = useNavigate();

  //initializing queryClient which will contain cached data
  const queryClient = useQueryClient();

  const editor = useEditor({
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({ link: false }),
      Link,
      Superscript,
      SubScript,
      Highlight,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
    ],
    content: description,
    onUpdate: ({ editor }) => {
      setDescription(editor.getHTML());
    },
  });

  const addMutation = useMutation({
    mutationFn: noteService.createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });

      if (setActiveTab) setActiveTab("/");

      navigate("/");
    },
    onError: (err) => {
      console.error(err);
      console.log("Failed to create a note");
    },
  });

  //handling submition of
  const handleSubmit = async (e) => {
    e?.preventDefault();

    // object that contains title and description of the new note
    const newNote = {
      title,
      description,
    };

    addMutation.mutate(newNote);
  };

  // function of closing the note ui
  const handleClose = () => {
    navigate("/"); // otherwise go to the dashboard page
    setActiveTab("/");
  };

  return (
    <form onSubmit={handleSubmit} className="note-container">
      <div className="button-container">
        <div>
          <Button type="submit" radius="md" size="md" color="green" h={75}>
            Save
          </Button>
        </div>
        <div>
          <Textarea
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            w={1230}
            rows={2}
            placeholder="Title.."
            radius="md"
            variant="filled"
            size="lg"
            autoFocus
          ></Textarea>
        </div>
        <div>
          <Button
            type="button"
            onClick={handleClose}
            radius="md"
            size="md"
            color="red"
            h={75}
          >
            Close
          </Button>
        </div>
      </div>

      <RichTextEditor
        editor={editor}
        style={{ marginTop: 25, marginLeft: 10 }}
        w={1415}
      >
        <RichTextEditor.Toolbar
          sticky
          stickyOffset="var(--docs-header-height)"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Bold />
            <RichTextEditor.Italic />
            <RichTextEditor.Underline />
            <RichTextEditor.Strikethrough />
            <RichTextEditor.ClearFormatting />
            <RichTextEditor.Highlight />
            <RichTextEditor.Code />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.H1 />
            <RichTextEditor.H2 />
            <RichTextEditor.H3 />
            <RichTextEditor.H4 />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Blockquote />
            <RichTextEditor.Hr />
            <RichTextEditor.BulletList />
            <RichTextEditor.OrderedList />
            <RichTextEditor.Subscript />
            <RichTextEditor.Superscript />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Link />
            <RichTextEditor.Unlink />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.AlignLeft />
            <RichTextEditor.AlignCenter />
            <RichTextEditor.AlignJustify />
            <RichTextEditor.AlignRight />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Undo />
            <RichTextEditor.Redo />
          </RichTextEditor.ControlsGroup>
        </RichTextEditor.Toolbar>

        <RichTextEditor.Content h={515} style={{ overflowY: "scroll" }} />
      </RichTextEditor>
    </form>
  );
}
