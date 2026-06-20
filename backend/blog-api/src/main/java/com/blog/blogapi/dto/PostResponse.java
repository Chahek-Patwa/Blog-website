package com.blog.blogapi.dto;

import java.time.LocalDateTime;

public class PostResponse {

    private String id;
    private String title;
    private String content;
    private String authorId;
    private LocalDateTime createdAt;

    public PostResponse(String id, String title, String content, String authorId, LocalDateTime createdAt) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.authorId = authorId;
        this.createdAt = createdAt;
    }

    public String getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getContent() {
        return content;
    }

    public String getAuthorId() {
        return authorId;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
