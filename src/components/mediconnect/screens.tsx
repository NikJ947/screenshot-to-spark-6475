import { useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  BookOpen,
  Mail,
  ShieldCheck,
  Send,
  HeartPulse,
  CheckCircle2,
  FileText,
  Phone,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/demo-context";
import { chatReply, needsEmergencyHelp, emergencyInstruction } from "@/lib/demo";
import type { Enquiry, EnquiryStatus } from "@/lib/demo";
import { PublicHeader, DemoNotice, EmergencyNotice } from "./shell";
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
}): ReactElement {
  return (
    <div className="page-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
export function LoginScreen({ staff = false }: { readonly staff?: boolean }): ReactElement {
  return (
    <>
      <PublicHeader />
      <DemoNotice />
      <main className="login-main">
        <div className="login-panel">
          <div className="feature-icon">{staff ? <Users /> : <HeartPulse />}</div>
          <h1>{staff ? "Healthcare staff login" : "Patient login"}</h1>
          <p>
            {staff
              ? "A connected view of the people in your care."
              : "Your recovery. Your care team. One welcoming space."}
          </p>
          <div className="demo-account">
            <span className="avatar">{staff ? "AN" : "NM"}</span>
            <div>
              <strong>{staff ? "Aisha Naidoo" : "Nomsa Mokoena"}</strong>
              <p>
                {staff ? "Fictional care coordinator" : "Fictional patient"} · Ubuntu Care Centre
              </p>
            </div>
          </div>
          <p className="form-note">
            This is a demonstration, not a real login. Please do not enter personal information.
            Nothing is sent to a healthcare facility.
          </p>
          <Button asChild size="lg" className="w-full">
            <Link to={staff ? "/staff" : "/patient"}>
              Enter {staff ? "staff" : "patient"} demonstration <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="link" className="mt-4 w-full">
            <Link to={staff ? "/patient/login" : "/staff/login"}>
              {staff ? "Looking for the patient area?" : "Are you a healthcare staff member?"}
            </Link>
          </Button>
          <div className="mt-6">
            <EmergencyNotice />
          </div>
        </div>
      </main>
    </>
  );
}
export function StatusBadge({ status }: { readonly status: EnquiryStatus }): ReactElement {
  const style =
    status === "Resolved" ? "status-resolved" : status === "In progress" ? "status-progress" : "";
  return <span className={`status ${style}`}>{status}</span>;
}
export function EnquiryList({
  enquiries,
  staff = false,
}: {
  readonly enquiries: ReadonlyArray<Enquiry>;
  readonly staff?: boolean;
}): ReactElement {
  if (enquiries.length === 0) {
    return <p className="form-note">No enquiries here yet.</p>;
  }
  return (
    <div className="enquiry-list">
      {enquiries.map((enquiry) => (
        <article key={enquiry.id} className="enquiry-row">
          <div>
            <h3>{enquiry.topic}</h3>
            <p>
              {enquiry.id} · {staff ? enquiry.patient : "Ubuntu Care Centre"}
              {enquiry.replies.length > 0 ? ` · ${enquiry.replies.length} reply` : ""}
            </p>
          </div>
          <div className="row-actions">
            <StatusBadge status={enquiry.status} />
            <Button asChild variant="ghost" size="icon">
              <Link
                aria-label={`View ${enquiry.id}`}
                to={staff ? "/staff/enquiries/$id" : "/patient/enquiries/$id"}
                params={{ id: enquiry.id }}
              >
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
export function Dashboard({ staff = false }: { readonly staff?: boolean }): ReactElement {
  const { enquiries } = useDemo();
  const visible = staff
    ? enquiries
    : enquiries.filter((enquiry) => enquiry.patient === "Nomsa Mokoena");
  return (
    <>
      <PageHeading
        eyebrow={staff ? "CARE TEAM OVERVIEW" : "A LITTLE SUPPORT, EVERY STEP"}
        title={staff ? "Welcome back, Aisha" : "Hello, Nomsa"}
        description={
          staff
            ? "Keep patient conversations moving, with care."
            : "It’s good to see you. Your care team is still by your side."
        }
      />
      {staff ? null : (
        <section className="dashboard-welcome">
          <h2>You’re home. You’re not on your own.</h2>
          <p>Find your recovery information or get in touch with your care team.</p>
          <Button asChild>
            <Link to="/patient/chat">
              <MessageCircle />
              Talk to the care assistant <ArrowRight />
            </Link>
          </Button>
        </section>
      )}
      <div className="stat-grid">
        {(["Pending", "In progress", "Resolved"] satisfies Array<EnquiryStatus>).map((status) => (
          <div className="stat-card" key={status}>
            <strong>{visible.filter((enquiry) => enquiry.status === status).length}</strong>
            <span>{status} enquiries</span>
          </div>
        ))}
      </div>
      {staff ? null : (
        <div className="flex flex-wrap gap-3 mb-8">
          <Button asChild variant="outline" size="lg">
            <Link to="/patient/recovery">
              <BookOpen />
              Recovery information
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/patient/contact">
              <Mail />
              Contact care team
            </Link>
          </Button>
        </div>
      )}
      <div className="flex items-center justify-between gap-3">
        <h2 className="section-title">
          {staff ? "Recent patient enquiries" : "Your recent enquiries"}
        </h2>
        <Button asChild variant="link">
          <Link to={staff ? "/staff/enquiries" : "/patient/enquiries"}>
            View all <ArrowRight />
          </Link>
        </Button>
      </div>
      <EnquiryList enquiries={visible} staff={staff} />
    </>
  );
}
export function EnquiriesScreen({ staff = false }: { readonly staff?: boolean }): ReactElement {
  const { enquiries } = useDemo();
  const [filter, setFilter] = useState<EnquiryStatus | "All">("All");
  const visible = enquiries.filter(
    (enquiry) =>
      (staff || enquiry.patient === "Nomsa Mokoena") &&
      (filter === "All" || enquiry.status === filter),
  );
  return (
    <>
      <PageHeading
        eyebrow={staff ? "CONNECTED CARE" : "YOUR CONVERSATIONS"}
        title={staff ? "Patient enquiries" : "My enquiries"}
        description={
          staff
            ? "Review messages, respond and keep patients informed."
            : "Keep track of your messages and replies from your care team."
        }
      />
      <div className="suggestions" role="group" aria-label="Filter enquiries">
        {(["All", "Pending", "In progress", "Resolved"] satisfies Array<EnquiryStatus | "All">).map(
          (status) => (
            <Button
              key={status}
              variant={filter === status ? "default" : "outline"}
              onClick={() => {
                setFilter(status);
              }}
              aria-pressed={filter === status}
            >
              {status}
            </Button>
          ),
        )}
      </div>
      <EnquiryList enquiries={visible} staff={staff} />
      {staff ? null : (
        <Button asChild className="mt-6" size="lg">
          <Link to="/patient/contact">
            <Mail />
            New enquiry
          </Link>
        </Button>
      )}
    </>
  );
}
export function ContactScreen(): ReactElement {
  const { addEnquiry } = useDemo();
  const navigate = useNavigate();
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const urgent = needsEmergencyHelp(message);
  function submit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (topic.trim().length === 0 || message.trim().length === 0) {
      return;
    }
    const id = addEnquiry(topic.trim(), message.trim());
    void navigate({ to: "/patient/enquiries/$id", params: { id } });
  }
  return (
    <>
      <PageHeading
        eyebrow="WE’RE HERE TO LISTEN"
        title="Contact your care team"
        description="Send a question to Ubuntu Care Centre’s demonstration care team."
      />
      <p className="form-note">
        Use fictional information only. This form is not monitored and must not be used for urgent
        medical concerns.
      </p>
      {urgent ? (
        <div className="mb-6" role="alert">
          <EmergencyNotice />
        </div>
      ) : null}
      <form onSubmit={submit}>
        <div className="form-field">
          <label htmlFor="topic">What is your question about?</label>
          <input
            id="topic"
            value={topic}
            onChange={(event) => {
              setTopic(event.target.value);
            }}
            placeholder="For example, my discharge documents"
            maxLength={120}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="message">Your message</label>
          <textarea
            id="message"
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
            }}
            placeholder="Tell the demonstration care team what you need help with…"
            maxLength={3000}
            required
          />
        </div>
        <Button size="lg" type="submit">
          <Send />
          Send demonstration enquiry
        </Button>
      </form>
    </>
  );
}
export function EnquiryDetail({
  id,
  staff = false,
}: {
  readonly id: string;
  readonly staff?: boolean;
}): ReactElement {
  const { enquiries, respond } = useDemo();
  const enquiry = enquiries.find(
    (item) => item.id === id && (staff || item.patient === "Nomsa Mokoena"),
  );
  const [reply, setReply] = useState("");
  const [status, setStatus] = useState<EnquiryStatus>(enquiry?.status ?? "Pending");
  const [saved, setSaved] = useState(false);
  if (enquiry === undefined) {
    return (
      <>
        <PageHeading
          eyebrow="ENQUIRIES"
          title="Enquiry unavailable"
          description="This demonstration enquiry could not be found. Refreshing resets the sample messages."
        />
        <Button asChild>
          <Link to={staff ? "/staff/enquiries" : "/patient/enquiries"}>Back to enquiries</Link>
        </Button>
      </>
    );
  }
  function submit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    respond(id, status, reply);
    setReply("");
    setSaved(true);
  }
  return (
    <>
      <Button asChild variant="link" className="px-0 mb-4">
        <Link to={staff ? "/staff/enquiries" : "/patient/enquiries"}>
          <ArrowLeft />
          Back to enquiries
        </Link>
      </Button>
      <PageHeading
        eyebrow={enquiry.id}
        title={enquiry.topic}
        description={
          staff
            ? `${enquiry.patient} · Fictional patient`
            : "Your message to the demonstration care team"
        }
      />
      <div className="message-card">
        <div className="flex items-center justify-between gap-3">
          <strong>{enquiry.patient}</strong>
          <StatusBadge status={enquiry.status} />
        </div>
        <p>{enquiry.message}</p>
      </div>
      {needsEmergencyHelp(enquiry.message) ? (
        <div className="mb-5" role="alert">
          <EmergencyNotice />
        </div>
      ) : null}
      <h2 className="section-title">Care team replies</h2>
      {enquiry.replies.length === 0 ? (
        <p className="form-note">
          Your demonstration enquiry has been received. There is no reply yet. For an emergency,
          seek help immediately.
        </p>
      ) : (
        enquiry.replies.map((text, index) => (
          <div className="reply-card" key={`${enquiry.id}-${index}`}>
            <strong>Ubuntu Care Centre · Demonstration care team</strong>
            <p>{text}</p>
          </div>
        ))
      )}
      {staff ? (
        <form onSubmit={submit} className="mt-8">
          <h2 className="section-title">Respond to this enquiry</h2>
          <p className="form-note">
            Fictional replies only. Clinical decisions belong to qualified healthcare professionals.
          </p>
          <div className="form-field">
            <label htmlFor="reply">Your reply (optional for a status update)</label>
            <textarea
              id="reply"
              value={reply}
              onChange={(event) => {
                setReply(event.target.value);
                setSaved(false);
              }}
              maxLength={3000}
              placeholder="Write a demonstration reply…"
            />
          </div>
          <div className="form-field">
            <label htmlFor="status">Enquiry status</label>
            <select
              id="status"
              value={status}
              onChange={(event) => {
                const value = event.target.value;
                if (value === "Pending" || value === "In progress" || value === "Resolved") {
                  setStatus(value);
                  setSaved(false);
                }
              }}
            >
              <option>Pending</option>
              <option>In progress</option>
              <option>Resolved</option>
            </select>
          </div>
          <Button type="submit" size="lg">
            <CheckCircle2 />
            Save response and status
          </Button>
          {saved ? (
            <p className="feedback" role="status">
              Saved. The patient demonstration now shows this update.
            </p>
          ) : null}
        </form>
      ) : (
        <p className="form-note mt-6">
          This is a temporary demonstration. Messages are not sent to a real healthcare facility.
        </p>
      )}
    </>
  );
}
interface ChatMessage {
  readonly id: number;
  readonly user: boolean;
  readonly text: string;
}
export function ChatScreen(): ReactElement {
  const [messages, setMessages] = useState<ReadonlyArray<ChatMessage>>([
    {
      id: 0,
      user: false,
      text: "Hello, Nomsa. I can help you find sample recovery information or connect with the demonstration care team. I cannot provide medical advice. What would you like help with?",
    },
  ]);
  const [input, setInput] = useState("");
  const urgent = needsEmergencyHelp(input);
  function send(text: string): void {
    if (text.trim().length === 0) {
      return;
    }
    setMessages((previous) => [
      ...previous,
      { id: previous.length, user: true, text: text.trim() },
      { id: previous.length + 1, user: false, text: chatReply(text) },
    ]);
    setInput("");
  }
  function submit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    send(input);
  }
  return (
    <>
      <PageHeading
        eyebrow="SUPPORT, NOT MEDICAL ADVICE"
        title="Your care assistant"
        description="A little help finding information and reaching the right people."
      />
      <p className="form-note">
        Scripted demonstration replies, not live AI. For any clinical concern, speak to a healthcare
        professional.
      </p>
      <div className="suggestions">
        {["Find discharge instructions", "Check enquiry status", "Contact my care team"].map(
          (text) => (
            <Button
              key={text}
              variant="outline"
              onClick={() => {
                send(text);
              }}
            >
              {text}
            </Button>
          ),
        )}
      </div>
      {urgent ? (
        <div className="mb-5" role="alert">
          <EmergencyNotice />
        </div>
      ) : null}
      <div className="chat-surface">
        <div className="chat-header">
          <span className="avatar">
            <HeartPulse size={21} />
          </span>
          <div>
            <strong>MediConnect care assistant</strong>
            <small>Scripted support · Demonstration</small>
          </div>
        </div>
        <div className="chat-messages" aria-live="polite">
          {messages.map((message) => (
            <div
              key={message.id}
              className={message.user ? "chat-bubble chat-user" : "chat-bubble"}
              role={message.text === emergencyInstruction ? "alert" : undefined}
            >
              {message.text}
            </div>
          ))}
        </div>
        <form onSubmit={submit} className="chat-input">
          <input
            aria-label="Your question"
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
            }}
            placeholder="Type your question…"
            maxLength={2000}
            required
          />
          <Button type="submit" size="lg" aria-label="Send question">
            <Send />
          </Button>
        </form>
      </div>
      <Button asChild variant="link" className="mt-4 px-0">
        <Link to="/patient/contact">
          Contact a healthcare professional <ArrowRight />
        </Link>
      </Button>
    </>
  );
}
export function RecoveryScreen(): ReactElement {
  return (
    <>
      <PageHeading
        eyebrow="ONE STEP AT A TIME"
        title="Recovery information"
        description="A place for the information you receive from your healthcare facility."
      />
      <div className="feedback">
        <ShieldCheck className="inline mr-2" size={17} />
        Fictional sample content — not facility-approved medical guidance.
      </div>
      <section className="recovery-topic">
        <h2>
          <FileText size={21} />
          Your discharge documents
        </h2>
        <p>
          This is where discharge documents from your healthcare facility would appear. No medical
          documents are attached in this demonstration. Contact your care team if you need a copy or
          help understanding your instructions.
        </p>
      </section>
      <section className="recovery-topic">
        <h2>
          <BookOpen size={21} />
          Understanding your recovery plan
        </h2>
        <p>
          Your healthcare facility will provide your individual recovery instructions. Ask your care
          team to explain anything that is unclear. This demonstration cannot tell you which
          activities, treatments or medicines are appropriate for you.
        </p>
      </section>
      <section className="recovery-topic">
        <h2>
          <Phone size={21} />
          Knowing who to contact
        </h2>
        <p>
          For questions about your recovery, contact an appropriate healthcare professional. Do not
          wait for a message response if you need urgent help.
        </p>
      </section>
      <Button asChild size="lg" className="mt-7">
        <Link to="/patient/contact">
          <Mail />
          Ask your care team <ArrowRight />
        </Link>
      </Button>
    </>
  );
}
