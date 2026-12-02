// importing external packages
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Textarea, Button, Skeleton } from "@mantine/core";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { RichTextEditor, Link } from "@mantine/tiptap";
import { useEditor } from "@tiptap/react";
import Highlight from "@tiptap/extension-highlight";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import Superscript from "@tiptap/extension-superscript";
import SubScript from "@tiptap/extension-subscript";

//importing internal packages
import noteService from "../sevices/noteService";

export default function EditNote({ setActiveTab }) {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // fetching a certain note by its id
  const { data: noteData, isLoading } = useQuery({
    queryKey: ["note", id],
    queryFn: () => noteService.getANote(id),
  });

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

  // when data arrives store them into the their states
  useEffect(() => {
    if (noteData) {
      setTitle(noteData.title);
      setDescription(noteData.description);
      if (editor && !editor.isDestroyed) {
        editor.commands.setContent(noteData.description);
      }
    }
  }, [noteData, editor]);

  // updating the note
  const updateMutation = useMutation({
    mutationFn: (updatedNote) => noteService.updateNote(updatedNote, id), // calling the updatedNote function to update the note
    onSuccess: () => {
      // updating both the main list and that certain note
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      queryClient.invalidateQueries({ queryKey: ["note", id] });

      if (setActiveTab) setActiveTab("/");
      navigate("/");
    },
    onError: (err) => {
      console.error(err);
      console.log("Failed to update the note");
    },
  });

  //handling the submition
  const handleSubmit = async (e) => {
    e?.preventDefault();

    // object that contains title and description of the new note
    const updatedNote = {
      title,
      description,
    };

    updateMutation.mutate(updatedNote);
  };

  // function of closing the note ui
  const handleClose = () => {
    navigate("/"); // otherwise go to the dashboard page
    setActiveTab("/");
  };

  // loadind ui
  if (isLoading) {
    return (
      <div className="note-container" style={{ padding: 20 }}>
        <Skeleton height={75} radius="md" mb="xl" />
        <Skeleton height={400} radius="md" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="note-container">
      <div className="button-container">
        <div>
          <Button
            type="submit"
            radius="md"
            size="md"
            color="green"
            h={75}
            loading={updateMutation.isPending}
          >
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

      {/* <div style={{ marginTop: 20, marginLeft: 5 }}>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          w={1422}
          rows={20}
          placeholder="Description.."
          radius="md"
          variant="filled"
          size="lg"
        ></Textarea>
      </div> */}
    </form>
  );
}
