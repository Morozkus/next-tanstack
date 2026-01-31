"use client";

import { useEffect, useState } from "react";
import styles from "./posts-list.module.css";
import { usePosts } from "@/src/modules/Post/hooks/usePosts";
import { EntryWindowPageComponents } from "@/src/ui";
import { Post } from "@/src/shared/types/Post";
import { useQueryClient } from "@tanstack/react-query";

const PostList = () => {
  const queryClient = useQueryClient();
  const { posts, config, remove, removeWithError, update } = usePosts();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");

  const handleEdit = (id: number, title: string, body: string) => {
    setEditingId(id);
    setEditTitle(title);
    setEditBody(body);
  };

  const handleSave = (post: Post) => {
    update({ updatedPost: { ...post, title: editTitle, body: editBody } });
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditTitle("");
    setEditBody("");
  };

  const cancelQueries = () => queryClient.cancelQueries();
  const removeQuieries = () => queryClient.removeQueries();
  const refetchQuieries = () => queryClient.refetchQueries();
  const invalidateQuieries = () => queryClient.invalidateQueries();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Посты</h1>
        <div className={styles.controls}>
          <button className={styles.controlBtn} onClick={cancelQueries}>
            Cancel Quieries
          </button>
          <button className={styles.controlBtn} onClick={removeQuieries}>
            Remove Quieries
          </button>
          <button className={styles.controlBtn} onClick={refetchQuieries}>
            Refetch Quieries
          </button>
          <button className={styles.controlBtn} onClick={invalidateQuieries}>
            Invalidate Quieries
          </button>
        </div>
      </div>

      <ul className={styles.list} style={{ position: "relative" }}>
        {posts.map((post) => (
          <li key={post.id} className={styles.card}>
            {editingId === post.id ? (
              <div className={styles.editForm}>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className={styles.inputTitle}
                  placeholder="Заголовок"
                />
                <textarea
                  value={editBody}
                  onChange={(e) => setEditBody(e.target.value)}
                  className={styles.inputBody}
                  placeholder="Текст поста"
                  rows={4}
                />
                <div className={styles.editActions}>
                  <button
                    onClick={() => handleSave(post)}
                    className={styles.btnSave}
                  >
                    Сохранить
                  </button>
                  <button onClick={handleCancel} className={styles.btnCancel}>
                    Отмена
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className={styles.content}>
                  <span className={styles.userId}>User #{post.userId}</span>
                  <h2 className={styles.postTitle}>{post.title}</h2>
                  <p className={styles.postBody}>{post.body}</p>
                </div>
                <div className={styles.actions}>
                  <button
                    onClick={() => handleEdit(post.id, post.title, post.body)}
                    className={styles.btnEdit}
                  >
                    Редактировать
                  </button>
                  <button
                    onClick={() => remove(post.id)}
                    className={styles.btnDelete}
                  >
                    Удалить
                  </button>
                  <button
                    onClick={() => removeWithError(post.id)}
                    className={styles.btnDelete}
                  >
                    Удалить с ошибкой
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
        <EntryWindowPageComponents
          onEntryWindow={
            config.hasNextPage && config.isFetching === false
              ? config.fetchNextPage
              : () => void 0
          }
        />
      </ul>
    </div>
  );
};

export default PostList;
