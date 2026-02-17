import {Elysia, t} from "elysia";
import { getPosts, createPost, getPostsById, updatePost, deletePost } from "../controllers/postControllers";

const Routes = new Elysia({
    prefix: "/posts"
})
    .get('/', getPosts)
    .get('/:id', ({params}) => getPostsById(params.id as string))
    .post('/', ({body}) => createPost(body as { title: string; content: string }), {
        body: t.Object({
            title: t.String({
                minLength: 3,
            }),
            content: t.String({
                minLength: 5,
            })
        })
    })
    .put('/:id', ({params, body}) => {
        return updatePost(
            params.id as string, 
            body as {
                title: string; content: string
          }
        )
    })
    .delete('/:id', ({params}) => deletePost(params.id as string))

export default Routes;
