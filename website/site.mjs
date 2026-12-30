// One entry per site. Every statement comes from the named repository's source on 2026-12-30.
const gh = (r) => `https://github.com/The-Running-Dev/SubZeroDev.${r}`;

export const site = { name: "architecture", title: "Architecture", projects: "Architecture", group: "Developer Tools",
  card: "How the SubZeroDev platform, automator and plugins fit.",
  headline: "How the Pieces Fit",
  intro: "Specifications and decisions that belong to no single product: what each part is for and in what order they get built. It is a working specification.",
  picture: (h) => h.flow(["Platform", "Automator", "Plugins, workflows, products"], "Each depends only on what is before it"),
  overview: (h) => h.table([["Platform", "A reusable application framework: hosting, configuration, identity, billing, storage, events."], ["Automator", "An orchestrator that runs plugins."], ["Plugins", "Run on their own; the Automator is a layer over the same contract."], ["Plugin contract", "Sits outside the stack and depends on nothing."]]),
  docs: (h) => h.part("The Dependency Rule", ["Platform never depends on the Automator or on a particular plugin.", "The Automator never absorbs a plugin's business logic.", "Plugins never depend on the Automator's internals."]) + h.p("The specifications themselves are private.") };
