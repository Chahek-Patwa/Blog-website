package com.blog.blogapi.Repository;

import com.blog.blogapi.Model.User;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface Userrepository extends MongoRepository<User, String> {

    Optional<User> findByEmail(String email);
}
