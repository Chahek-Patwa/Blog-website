package com.blog.blogapi.Repository;

import com.blog.blogapi.Model.Post;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface Postrepository extends MongoRepository<Post, String> {
}