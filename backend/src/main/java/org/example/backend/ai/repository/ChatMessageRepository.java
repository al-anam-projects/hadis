package org.example.backend.ai.repository;

import org.example.backend.ai.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {

    List<ChatMessage> findTop1000ByUserIdOrderByCreatedAtDesc(Long userId);

}