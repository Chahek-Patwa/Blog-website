package com.blog.blogapi.Service;

import com.blog.blogapi.Model.Post;
import java.util.List;

public interface PostService {

    List<Post> getAllPosts();

    Post getPostById(String id);

    Post createPost(Post post);

    Post updatePost(String id, Post post);

    void deletePost(String id);
}