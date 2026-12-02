import { useEffect, useRef, useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { MessageCircle, Plus, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/demo-context";
import { enquiryCategories, needsEmergencyHelp, suggestedCategory } from "@/lib/demo";
import { timestamp } from "@/lib/conversations";
import { EmergencyNotice } from "./shell";
export function ConversationsScreen(): ReactElement {
  const { conversations, startConversation } = useDemo();
  const navigate = useNavigate();
  function start(): void {
    const id = startConversation();
    void navigate({ to: "/patient/conversations/$id", params: { id } });
  }
  return (
    <>
      <div className="page-heading">
        <p className="eyebrow">METRO GENERAL HOSPITAL</p>
        <h1>My Conversations</h1>
        <p>Your saved questions, assistant answers and linked staff replies.</p>
      </div>
      <Button onClick={start} size="lg">
        <Plus />
        New conversation
      </Button>
      <div className="enquiry-list mt-6">
        {conversations.map((row) => (
          <article className="enquiry-row" key={row.id}>
            <div>
              <h3>{row.title}</h3>
              <p>
                {timestamp(row.updatedAt)} ·{" "}
                {row.messages.filter((message) => message.role === "user").length} questions
                {row.enquiryIds.length > 0 ? " · Escalated to staff" : ""}
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/patient/conversations/$id" params={{ id: row.id }}>
                Open conversation
              </Link>
            </Button>
          </article>
        ))}
      </div>
      {conversations.length === 0 ? <p className="form-note mt-6">No conversations yet.</p> : null}
    </>
  );
}
export function ConversationScreen({ id }: { readonly id: string }): ReactElement {
  const { conversations, enquiries, sendMessage, addEnquiry } = useDemo();
  const conversation = conversations.find((row) => row.id === id);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("General patient assistance");
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const composer = useRef<HTMLTextAreaElement | null>(null);
  const transcript = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    composer.current?.focus();
    if (transcript.current !== null) {
      transcript.current.scrollTop = transcript.current.scrollHeight;
    }
  }, [id, conversation?.messages.length]);
  if (conversation === undefined) {
    return (
      <div className="page-heading">
        <h1>Conversation unavailable</h1>
        <Button asChild>
          <Link to="/patient/conversations">My Conversations</Link>
        </Button>
      </div>
    );
  }
  const lastQuestion = conversation.messages.reduce(
    (last, message) =>
      message.role === "user" ? message.parts.map((part) => part.text).join("\n") : last,
    "",
  );
  function submit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    sendMessage(id, input);
    setCategory(suggestedCategory(input));
    setInput("");
    setConfirmation(null);
    composer.current?.focus();
  }
  function escalate(): void {
    const enquiryId = addEnquiry(lastQuestion.slice(0, 120), lastQuestion, category, id);
    setConfirmation(`Enquiry ${enquiryId} created and routed. Track it below.`);
  }
  const linked = enquiries.filter((row) => row.conversationId === id);
  return (
    <>
      <Button asChild variant="link" className="px-0">
        <Link to="/patient/conversations">Back to My Conversations</Link>
      </Button>
      <div className="page-heading">
        <p className="eyebrow">METRO GENERAL HOSPITAL</p>
        <h1>Your care assistant</h1>
        <p>
          {conversation.title} · {timestamp(conversation.createdAt)}
        </p>
      </div>
      <p className="form-note">
        Scripted demonstration assistant, not live AI. Fictional content requires clinical review.
        Staff inboxes are not an emergency service.
      </p>
      {needsEmergencyHelp(input) ? (
        <div role="alert" className="mb-4">
          <EmergencyNotice />
        </div>
      ) : null}
      <div className="chat-surface">
        <div className="chat-header">
          <MessageCircle />
          <div>
            <strong>MediConnect AI care assistant</strong>
            <small>Metro General Hospital · Scripted demonstration</small>
          </div>
        </div>
        <div ref={transcript} className="chat-messages" aria-live="polite">
          {conversation.messages.map((message) => (
            <div
              key={message.id}
              className={
                message.role === "user" ? "chat-bubble chat-user" : "chat-bubble chat-assistant"
              }
            >
              <strong>{message.role === "user" ? "You" : "Demonstration assistant"}</strong>
              {message.parts.map((part, index) => (
                <p key={`${message.id}-${index}`}>{part.text}</p>
              ))}
              <small>{timestamp(message.createdAt)}</small>
            </div>
          ))}
        </div>
        <form className="chat-input" onSubmit={submit}>
          <textarea
            ref={composer}
            aria-label="Your question"
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
            }}
            placeholder="Ask about your consultation…"
            maxLength={2000}
            required
          />
          <Button type="submit" size="icon" aria-label="Send question">
            <Send />
          </Button>
        </form>
      </div>
      {lastQuestion.length > 0 ? (
        <section className="recovery-topic">
          <h2>Request assistance from Metro General Hospital</h2>
          <p>
            Your latest question will be shared with the selected demonstration queue. Categories
            are administrative routing, not clinical triage.
          </p>
          <div className="form-field mt-4">
            <label htmlFor="escalation-category">Enquiry category</label>
            <select
              id="escalation-category"
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
              }}
            >
              {enquiryCategories.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </div>
          <Button onClick={escalate} disabled={linked.some((row) => row.message === lastQuestion)}>
            Speak to a Healthcare Professional
          </Button>
          {confirmation === null ? null : (
            <p role="status" className="feedback">
              {confirmation}
            </p>
          )}
        </section>
      ) : null}
      {linked.map((row) => (
        <section className="recovery-topic" key={row.id}>
          <h2>Escalated to staff · {row.status}</h2>
          <p>
            {row.category} → {row.queue}
            <br />
            {timestamp(row.createdAt)}
          </p>
          <p>Original question: {row.message}</p>
          {row.replyRecords.map((reply, index) => (
            <div className="reply-card mt-4" key={`${row.id}-${index}`}>
              <strong>{reply.author} · Staff response</strong>
              <p>{reply.text}</p>
              <small>{timestamp(reply.createdAt)}</small>
            </div>
          ))}
          <Button asChild variant="link">
            <Link to="/patient/enquiries/$id" params={{ id: row.id }}>
              View linked enquiry
            </Link>
          </Button>
        </section>
      ))}
    </>
  );
}
