# NBA Play-by-Play Viewer

## Live Demo

https://willowy-shortbread-7b14ed.netlify.app/

## Tech Stack

- React
- Vite
- Tailwind CSS

### Tooling

- ESLint & Prettier (code quality & formatting)
- PostCSS & Autoprefixer (CSS processing)

## Technical Decisions

I chose to use React because it is simple, fast, industry-standard, and scalable should I want to add more features in the future. Deciding to use a component library like React is a better choice than using a low-level DOM tool like vanilla.js or jQuery because they don't have built-in state management and using a full-stack framework such as Angular or Next.js would have increased the complexity with no benefit. React gives fast state updates without the overhead. Additionally, using a server framework such as Django or Flask would not have made sense as there is no server logic in this app. Lastly, I chose React specifically compared to other component libraries because it has more resources and is more well known than its counterparts such as Vue and Solid.js.

I chose to use Vite because it's a fast and modern development environment that doesn't require configuration. Create React App is outdated and slow, and Webpack would be too complex for this app.

While there are many benefits, some tradeoffs include that there is no server-side rendering, which can lead to worse SEO and initial load performance, and client-side only performance limits. If the app grows, some work will need to be offloaded to a server.

I chose Tailwind because it's a fast way to build UIs and you can build custom interfaces, unlike its counterpart Bootstrap.

## Data Findings

One interesting part of the data is that the shot coordinates are scaled to a full-sized court, although X and Y both range from 0 to 100. When creating my half-court diagram, I had to apply different transformations to data points on each side of the court.

Another interesting part of the data is that many fields are blank, which can cause errors if you don't code carefully around them. One way I handled this was by adding conditional statements to my play-by-play list to ensure that if data was missing, the app would still work smoothly.

## Feature Description

For my custom feature, I added a shot chart which shows a half-court diagram and utilizes the coordinates for attempted and made shots. You can toggle between all shots or filter by each team. Additionally, if you hover over a point, you can see who took the shot, whether they made it, and what quarter it was in.

## How to Run This App

1. **Install dependencies**
   ```sh
   npm install
   ```

2. **Start the development server**
   ```sh
   npm run dev
   ```
   The app will be available at [http://localhost:5173](http://localhost:5173) (or the port shown in your terminal).

## AI Disclosure

- **Figma AI**: Used to design a mockup for the general layout and color scheme. It helped guide the overall look and feel of the app.
- **GitHub Copilot**: Assisted with minor debugging tasks (e.g., import errors) and helped add generic rules to the ESLint config.
- **ChatGPT**: Helped refine the logic for transforming shot coordinates to fit a half-court diagram.


## Resources

- Half-court SVG from the NBA website.



