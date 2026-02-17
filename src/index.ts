import { Elysia } from "elysia";
import Routes from "./routes/post";

const app = new Elysia();
app.use(Routes);

app.get('/', () => "Hello World from Elysia King Dean")

app.group('/api', (app) => app.use(Routes))

app.listen(3000);
console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
