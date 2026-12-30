"use client";

import { useState } from "react";

import {
  FaqGroupSection,
  answered,
} from "@/components/sections/FaqList";

import { Container } from "@/components/ui/Container";
import { faqGroups, faqIntro } from "@/lib/data/faqs";

const topicDescriptions = [
  "Learn about prostheses, their benefits and available options.",
  "Healing, residual limb care and phantom limb sensations.",
  "Your first appointment and getting your first prosthesis.",
  "Socket fit, comfort, mobility and follow-up care.",
  "Prosthetic components, technology and maintenance.",
  "Funding programs and insurance coverage in Ontario.",
  "Appointments, questions and clinical support.",
];

export default function FaqExplorer() {
  const [search, setSearch] = useState("");

  const groups = faqGroups.filter(
    (group) =>
      answered(group.faqs).length > 0 || group.emptyMessage
  );

  const searchTerm = search.trim().toLowerCase();

  const filteredGroups = groups
    .map((group) => ({
      ...group,
      faqs: group.faqs.filter(
        (faq) =>
          !searchTerm ||
          JSON.stringify(faq).toLowerCase().includes(searchTerm) ||
          group.title.toLowerCase().includes(searchTerm)
      ),
    }))
    .filter(
      (group) =>
        answered(group.faqs).length > 0 ||
        (!searchTerm && group.emptyMessage)
    );

  const resultCount = filteredGroups.reduce(
    (total, group) => total + answered(group.faqs).length,
    0
  );

  return (
    <>
      {/* HEADER AND SEARCH */}

      <section className="border-b border-line bg-mist py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-5xl">

            <h1 className="text-3xl font-bold text-brand sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h1>

            <h2 className="mt-4 text-xl font-semibold text-brand sm:text-2xl">
              Your Questions. Our Guidance.
            </h2>

            <p className="mt-5 max-w-3xl leading-relaxed">
              {faqIntro}
            </p>

            <div className="mt-8 max-w-3xl">

              <label
                htmlFor="faq-search"
                className="mb-3 block font-bold text-brand"
              >
                What would you like to know?
              </label>

              <div className="flex items-center gap-4 rounded-xl border border-line bg-white px-5 py-4 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-brand"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>

                <input
                  id="faq-search"
                  type="search"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search your questions..."
                  className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="shrink-0 text-sm font-bold text-brand"
                  >
                    Clear
                  </button>
                )}

              </div>

              <p className="mt-3 text-sm text-muted">
                Try searching for socket, pain, walking,
                funding or appointment.
              </p>

            </div>

          </div>
        </Container>
      </section>

      {/* BROWSE BY TOPIC */}

      {!searchTerm && (
        <Container className="py-12 sm:py-14">

          <div className="mx-auto max-w-5xl">

            <h2 className="text-3xl font-bold text-brand">
              Browse by Topic
            </h2>

            <p className="mb-8 mt-3 leading-relaxed">
              Select a topic to find answers to your questions.
            </p>

            <nav aria-label="FAQ topics">

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                {groups.map((group, index) => (
                  <a
                    key={group.id}
                    href={`#${group.id}`}
                    className="group flex flex-col rounded-xl border border-line bg-mist p-6 no-underline transition-colors hover:border-brand hover:bg-white"
                  >

                    <h3 className="text-lg font-bold leading-snug text-brand">
                      {group.title}
                    </h3>

                    {topicDescriptions[index] && (
                      <p className="mt-3 text-sm leading-relaxed text-ink">
                        {topicDescriptions[index]}
                      </p>
                    )}

                    <span className="mt-auto pt-5 text-sm font-semibold text-brand">
                      View questions →
                    </span>

                  </a>
                ))}

              </div>

            </nav>

          </div>

        </Container>
      )}

      {/* MAIN FAQ SECTION */}

      <section className="border-t border-line bg-white">

        <Container className="py-12 sm:py-16">

          <div className="mx-auto max-w-5xl">

            {searchTerm && (
              <div
                className="mb-8"
                aria-live="polite"
              >

                <h2 className="text-2xl font-bold text-brand">
                  Search Results
                </h2>

                <p className="mt-3">
                  {resultCount}{" "}
                  {resultCount === 1 ? "question" : "questions"}{" "}
                  found for &quot;{search}&quot;.
                </p>

              </div>
            )}

            <div className="grid items-start gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">

              {/* STICKY TOPIC SIDEBAR */}

              <aside className="hidden lg:sticky lg:top-24 lg:block">

                <nav
                  aria-label="FAQ section navigation"
                  className="rounded-xl border border-line bg-mist p-5"
                >

                  <h2 className="mb-5 text-lg font-bold text-brand">
                    FAQ Topics
                  </h2>

                  <ul className="flex flex-col gap-2">

                    {filteredGroups.map((group) => (
                      <li key={group.id}>

                        <a
                          href={`#${group.id}`}
                          className="block rounded-md px-3 py-3 text-sm font-medium leading-relaxed text-brand no-underline hover:bg-white"
                        >
                          {group.title}
                        </a>

                      </li>
                    ))}

                  </ul>

                </nav>

              </aside>

              {/* QUESTIONS AND ANSWERS */}

              <div className="flex min-w-0 flex-col gap-12">

                {filteredGroups.length > 0 ? (
                  filteredGroups.map((group) => (
                    <div
                      key={group.id}
                      className="rounded-xl border border-line bg-white p-5 sm:p-7"
                    >

                      <FaqGroupSection group={group} />

                    </div>
                  ))
                ) : (
                  <div className="rounded-xl border border-line bg-mist p-8">

                    <h3 className="text-xl font-bold text-brand">
                      No matching questions found
                    </h3>

                    <p className="mt-4 leading-relaxed">
                      Try a different search term or contact
                      our clinic for assistance.
                    </p>

                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="mt-5 rounded-lg bg-brand px-5 py-3 font-bold text-white"
                    >
                      View All Questions
                    </button>

                  </div>
                )}

              </div>

            </div>

          </div>

        </Container>

      </section>

    </>
  );
}
