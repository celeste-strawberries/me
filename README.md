# Ahmed Ridha Lazhari Portfolio

The portfolio is published with GitHub Pages.

## Updating portfolio content

Visitor-facing copy and structured content are centralized in
[`src/data/portfolio.json`](./src/data/portfolio.json). This includes profile
details, navigation, page headings, skills, tools, projects, links, and CV
labels. Add or remove a project by editing the `projects.items` array; project
entries use `icon`, `category`, `title`, `description`, `techStack`, and
`githubUrl`. The portrait filename is configured in `profile.portrait` and
must exist in `public/`. Icons support `cpu`, `smartphone`, `video`, and `zap`.

The CV is generated in the browser when the download button is selected. It
uses the same JSON data as the site, so updated profile details, skills, and
projects appear in the next downloaded PDF without maintaining a separate CV
file. Search metadata and the production app manifest are also populated from
the JSON during the build. The CV generation code is in
[`src/utils/generateCv.js`](./src/utils/generateCv.js).

## Checks

Run `npm test -- --watchAll=false` and `npm run build` before publishing.
