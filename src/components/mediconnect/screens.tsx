import { useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  BookOpen,
  Mail,
  Send,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/demo-context";
import {
  needsEmergencyHelp,
  consultationInfo,
  enquiryCategories,
  recoveryDocuments,
} from "@/lib/demo";
import { timestamp } from "@/lib/conversations";
import type { Enquiry, EnquiryStatus } from "@/lib/demo";
import { EmergencyNotice } from "./shell";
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
export { LoginScreen } from "./account-screens";
export function StatusBadge({ status }: { readonly status: EnquiryStatus }): ReactElement {
  const style =
    status === "Resolved" ? "status-resolved" : status === "In Progress" ? "status-progress" : "";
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
              {enquiry.id} · {staff ? enquiry.patient : "Metro General Hospital"}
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
  const { enquiries, currentAccount, finishTutorial } = useDemo();
  const visible = enquiries;
  return (
    <>
      <PageHeading
        eyebrow={staff ? "CARE TEAM OVERVIEW" : "A LITTLE SUPPORT, EVERY STEP"}
        title={`Welcome, ${currentAccount?.name ?? ""}`}
        description={
          staff
            ? "Keep patient conversations moving, with care."
            : "It’s good to see you. Your care team is still by your side."
        }
      />
      <p className="feedback">
        Metro General Hospital · Fictional demonstration
        <br />
        {staff
          ? `${currentAccount?.department ?? ""} · ${currentAccount?.jobTitle ?? ""}`
          : `${currentAccount?.reference ?? ""} · ${currentAccount?.category ?? ""}`}
      </p>
      {!staff && currentAccount?.tutorialSeen === false ? (
        <section className="recovery-topic">
          <h2>Your first visit</h2>
          <ol className="tutorial-list">
            <li>Open Care assistant and start a conversation to ask a question.</li>
            <li>Open Consultation & recovery to read fictional information.</li>
            <li>Return to My Conversations to reopen saved questions and answers.</li>
            <li>Choose Speak to a Healthcare Professional to send a question to staff.</li>
            <li>Check My enquiries or the linked conversation for staff replies.</li>
          </ol>
          <Button onClick={finishTutorial} variant="outline">
            Got it
          </Button>
        </section>
      ) : null}
      {staff ? null : (
        <section className="dashboard-welcome">
          <h2>Support beyond your consultation.</h2>
          <p>Find your consultation information or get in touch with your care team.</p>
          <Button asChild>
            <Link to="/patient/chat">
              <MessageCircle />
              Talk to the care assistant <ArrowRight />
            </Link>
          </Button>
        </section>
      )}
      {staff ? null : (
        <section className="recovery-topic mb-6">
          <h2>Your consultation</h2>
          <p>{consultationInfo(currentAccount)}</p>
        </section>
      )}
      <div className="stat-grid">
        {(["Pending", "In Progress", "Resolved"] satisfies Array<EnquiryStatus>).map((status) => (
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
  const visible = enquiries.filter((enquiry) => filter === "All" || enquiry.status === filter);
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
        {(["All", "Pending", "In Progress", "Resolved"] satisfies Array<EnquiryStatus | "All">).map(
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
  const [category, setCategory] = useState("General patient assistance");
  const urgent = needsEmergencyHelp(message);
  function submit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (topic.trim().length === 0 || message.trim().length === 0) {
      return;
    }
    const id = addEnquiry(topic.trim(), message.trim(), category);
    void navigate({ to: "/patient/enquiries/$id", params: { id } });
  }
  return (
    <>
      <PageHeading
        eyebrow="WE’RE HERE TO LISTEN"
        title="Contact your care team"
        description="Send a question to Metro General Hospital’s demonstration care team."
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
          <label htmlFor="category">Enquiry category</label>
          <select
            id="category"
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
  const enquiry = enquiries.find((item) => item.id === id);
  const [reply, setReply] = useState("");
  const [status, setStatus] = useState<EnquiryStatus>(enquiry?.status ?? "Pending");
  const [saved, setSaved] = useState(false);
  if (enquiry === undefined) {
    return (
      <>
        <PageHeading
          eyebrow="ENQUIRIES"
          title="Enquiry unavailable"
          description="This enquiry is unavailable to your account."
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
      <p className="feedback">
        Metro General Hospital · {enquiry.patientReference}
        <br />
        {enquiry.category} → {enquiry.queue}
        <br />
        {timestamp(enquiry.createdAt)} · Assigned to: {enquiry.assignedTo || "Unassigned"}
      </p>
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
            <strong>Metro General Hospital · Demonstration care team</strong>
            <p>{text}</p>
            <small>
              {enquiry.replyRecords[index]?.author ?? "Demonstration care team"} ·{" "}
              {enquiry.replyRecords[index] === undefined
                ? "Fictional sample reply"
                : timestamp(enquiry.replyRecords[index].createdAt)}
            </small>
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
                if (value === "Pending" || value === "In Progress" || value === "Resolved") {
                  setStatus(value);
                  setSaved(false);
                }
              }}
            >
              <option>Pending</option>
              <option>In Progress</option>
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
export { ConversationsScreen as ChatScreen } from "./conversation-screens";
export function RecoveryScreen(): ReactElement {
  const { currentAccount } = useDemo();
  return (
    <>
      <PageHeading
        eyebrow="METRO GENERAL HOSPITAL"
        title="Consultation & recovery information"
        description="Fictional information for your consultation, treatment or recovery."
      />
      <p className="feedback">
        Fictional demonstration content — requires clinical review before real-world use. Not
        facility-approved medical guidance.
      </p>
      <section className="recovery-topic">
        <h2>Your consultation</h2>
        <p>
          {currentAccount?.name} · {currentAccount?.reference} · {currentAccount?.category}
        </p>
        <p>{consultationInfo(currentAccount)}</p>
      </section>
      {recoveryDocuments.map((document) => (
        <section className="recovery-topic" key={document.id}>
          <h2>{document.title}</h2>
          <p>{document.content}</p>
          <small>{document.id} · Fictional source</small>
        </section>
      ))}
      <Button asChild size="lg" className="mt-7">
        <Link to="/patient/contact">
          <Mail />
          Ask your care team
          <ArrowRight />
        </Link>
      </Button>
    </>
  );
}
