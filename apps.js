// The applications listed on the home page.
//
// To add an application, add an object to this list:
//
//   name         Title shown on the card.
//   description  One or two sentences.
//   url          Where "Open" goes. Either:
//                  - a folder in this repository, e.g. "myapp/"
//                  - another repository's GitHub Pages site, which GitHub
//                    serves at "/<RepoName>/" once Pages is enabled on it
//                  - any full URL
//   repo         (optional) Source repository, e.g. "HaikuZen/jslogo".
//   tags         (optional) Short labels.
//
// Cards appear in the order they are listed here.

window.APPS = [
  {
    name: "Logo Interpreter",
    description: "Draw with a turtle in the Logo programming language, right in the browser. Includes examples, a language reference and a procedure library.",
    url: "logo/",
    repo: "HaikuZen/jslogo",
    tags: ["JavaScript", "Education", "Graphics"]
  },

  // Example of an application published from another repository:
  // {
  //   name: "Immersive Track View",
  //   description: "Load a GPX track and travel it on a 3D map.",
  //   url: "/ImmersiveTrackView/",
  //   repo: "HaikuZen/ImmersiveTrackView",
  //   tags: ["WebGPU", "Maps"]
  // },
];
