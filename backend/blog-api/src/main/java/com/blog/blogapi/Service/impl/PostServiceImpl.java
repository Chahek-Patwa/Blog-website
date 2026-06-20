package com.blog.blogapi.Service.impl;

import com.blog.blogapi.Model.Post;
import com.blog.blogapi.Repository.Postrepository;
import com.blog.blogapi.Service.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PostServiceImpl implements PostService {

    @Autowired
    private Postrepository postRepository;

    @Override
    public List<Post> getAllPosts() {
        return postRepository.findAll();
    }

    @Override
    public Post getPostById(String id) {
        return postRepository.findById(id).orElse(null);
    }

    @Override
    public Post createPost(Post post) {
        return postRepository.save(post);
    }

    @Override
    public Post updatePost(String id, Post post) {
        Post existing = postRepository.findById(id).orElse(null);
        if (existing != null) {
            existing.setTitle(post.getTitle());
            existing.setContent(post.getContent());
            existing.setAuthorUsername(post.getAuthorUsername());
            existing.setCreatedAt(post.getCreatedAt());
            return postRepository.save(existing);
        }
        return null;
    }

    @Override
    public void deletePost(String id) {
        postRepository.deleteById(id);
    }
}