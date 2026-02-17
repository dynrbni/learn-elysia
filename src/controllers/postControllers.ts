import prisma from "../../database/prismaClient";

// get all posts
export const getPosts = async () => {
    try {
        const posts = await prisma.post.findMany({
            where: {
                deletedAt: null
            },
            orderBy: {
                id: "desc"
            }
        })  
        return {
            success: "true",
            msg: "List data posts",
            data: posts
        }
    } catch (error) {
        console.error("Error fetching posts:", error);
    }
}

// create post
export const createPost = async ( options: { title: string; content: string }) => {
    try {
        const newPost = await prisma.post.create({
            data: {
                title: options.title,
                content: options.content,
            }
        })
        return {
            success: "true",
            msg: "Post created succesfully",
            data: newPost
        }
    } catch (error) {
        console.error("Error creating post:", error)
    }
}

// get posts by id
export const getPostsById = async (id: string) => {
    try {
       const postId = parseInt(id);
       const post = await prisma.post.findUnique({
        where: {
            id: postId,
        }
       }) 

       if(!post) {
        return {
            success: "false",
            msg: "Post not found",
            data: null
        }
       }

       if(post.deletedAt) {
        return {
            success: "false",
            msg: "Post has been deleted",
            data: null
        }
       }

       return {
        success: "true",
        msg: "Detail Post found",
        data: post
       }
    } catch (error) {
        console.error("Error fetching post by id:", error)
    }
}

//update posts

export const updatePost = async (id: string, options: { title: string; content: string}) => {
    try {
        const postId = parseInt(id);
        const updatePost = await prisma.post.update({
            where: {
                id: postId
            },
            data:{
                title: options.title,
                content: options.content
            }
        })
        return {
            success: "true",
            msg: "Post updated successfully",
            data: updatePost
        }
    } catch (error) {
        console.error("Error updating post:", error)
    }
}

//delete post (soft delete)
export const deletePost = async (id: string) => {
    try {
        const postId = parseInt(id);
        const deletePost = await prisma.post.update({
            where:{
                id: postId
            },
            data: {
                deletedAt: new Date()
            }
        })
        return {
            success: "true",
            msg: "Post deleted successfully",
            data: deletePost
        }
        
    } catch (error) {
        console.error("Error deleting post:", error)
    }
}