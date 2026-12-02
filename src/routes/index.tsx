import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Heart,
  HeartHandshake,
  MessageCircle,
  BookOpen,
  ShieldCheck,
  Users,
  MapPin,
  LockKeyhole,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand, PublicHeader } from "@/components/mediconnect/shell";
import { pageHead } from "@/lib/demo";
import careAsset from "@/assets/mediconnect-care.asset.json";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "MediConnect AI — Metro General Hospital",
      "Connecting Patients. Empowering Healthcare. Register or log in to the fictional Metro General Hospital demonstration.",
    ),
  component: Welcome,
});
function Welcome() {
  return (
    <>
      <PublicHeader />
      <main>
        <section className="hero">
          <img
            className="hero-photo"
            src={careAsset.url}
            alt="A nurse and an older woman sharing a warm conversation over a tablet at home"
          />
          <div className="hero-content site-width">
            <div className="hero-copy">
              <span className="hero-label">
                <HeartHandshake size={15} />
                Metro General Hospital
              </span>
              <h1>
                <span className="text-primary">MediConnect AI</span>
              </h1>
              <p className="hero-tagline">
                Connecting Patients.
                <br />
                <span className="text-primary">Empowering Healthcare.</span>
              </p>
              <p className="hero-description">
                Metro General Hospital’s digital patient-support service. Find consultation and
                recovery information, ask questions and stay connected to your healthcare team.
              </p>
              <p className="form-note mt-3">
                Metro General Hospital is fictional. Use invented details only.
              </p>
              <div className="hero-actions">
                <Button asChild size="lg">
                  <Link to="/patient/register">
                    Create Patient Account
                    <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg">
                  <Link to="/patient/login">
                    <Heart size={18} />
                    Patient Login <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/staff/login">
                    <Users size={18} />
                    Healthcare Staff Login <ArrowRight />
                  </Link>
                </Button>
              </div>
              <p className="hero-assurance">
                <ShieldCheck size={16} />A supportive space. Not a substitute for your doctor.
              </p>
            </div>
          </div>
          <div className="photo-caption">
            <span className="warm-icon">
              <HeartHandshake size={23} />
            </span>
            <div>
              <strong>A little closer to your care team.</strong>
              <small>Wherever your recovery takes you.</small>
            </div>
          </div>
        </section>
        <div className="trust-strip">
          <div className="site-width trust-inner">
            <span>
              <MapPin />
              Designed for South African care
            </span>
            <span>
              <Users />
              Patients and care teams, connected
            </span>
            <span>
              <LockKeyhole />
              Fictional demonstration only
            </span>
          </div>
        </div>
        <section className="welcome-section site-width">
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <Button asChild variant="outline">
              <Link to="/onboarding">Patient onboarding & QR card</Link>
            </Button>
            <Button asChild variant="link">
              <Link to="/governance">Safety & governance</Link>
            </Button>
          </div>
          <p className="eyebrow">SUPPORT BEYOND EVERY CONSULTATION</p>
          <h2>Feel supported. Stay connected.</h2>
          <p className="section-description">
            A simpler way to find clarity and connect with the people looking after you.
          </p>
          <div className="feature-grid">
            <article className="feature-card">
              <span className="feature-icon">
                <BookOpen />
              </span>
              <h3>Your recovery, made clearer</h3>
              <p>
                A place for your discharge information, so you can find what you need when you’re
                back home.
              </p>
            </article>
            <article className="feature-card">
              <span className="feature-icon">
                <MessageCircle />
              </span>
              <h3>A question? Start here.</h3>
              <p>
                Get help finding information and know when to speak to a healthcare professional.
              </p>
            </article>
            <article className="feature-card">
              <span className="warm-icon mb-5">
                <HeartHandshake />
              </span>
              <h3>Your care team, within reach</h3>
              <p>
                Send an enquiry, follow its progress and read replies from your healthcare team.
              </p>
            </article>
          </div>
        </section>
        <section className="safety-band">
          <div className="site-width safety-inner">
            <ShieldCheck size={32} />
            <div>
              <strong>Here to support you. Never to replace your healthcare professional.</strong>
              <p>
                MediConnect AI does not diagnose or prescribe medication. For an emergency, call 112
                from a mobile phone or 10177 for an ambulance. Do not wait for a reply.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="public-footer site-width">
        <Brand />
        <p>© 2026 MediConnect AI · Demonstration only. All patient information is fictional.</p>
      </footer>
    </>
  );
}
