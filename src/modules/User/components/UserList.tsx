"use client";

import { useState } from "react";

import styles from "./users-list.module.css";
import { useUsers } from "@/src/modules/User/hooks/useUsers";
import { User } from "@/src/shared/types/User";

const UserList = () => {
  const { users, invalidate, update, remove } = useUsers();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");

  const handleSave = (user: User) => {
    update({ updatedUser: { ...user, name: editName } });
    setEditingId(null);
    setEditName("");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Пользователи</h1>

      <ul className={styles.list}>
        {users?.map((user) => (
          <li key={user.id} className={styles.card}>
            <img
              src={`https://i.pravatar.cc/150?img=${user.id}`}
              alt={user.name}
              className={styles.avatar}
            />

            <div className={styles.info}>
              {editingId === user.id ? (
                <input
                  type="text"
                  defaultValue={user.name}
                  onChange={(e) => setEditName(e.target.value)}
                  className={styles.input}
                  autoFocus
                />
              ) : (
                <>
                  <p className={styles.name}>{user.name}</p>
                  <p className={styles.email}>{user.email}</p>
                </>
              )}
            </div>

            <div className={styles.buttons}>
              {editingId === user.id ? (
                <>
                  <button
                    onClick={() => handleSave(user)}
                    className={`${styles.btn} ${styles.btnSave}`}
                  >
                    Сохранить
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className={`${styles.btn} ${styles.btnCancel}`}
                  >
                    Отмена
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setEditingId(user.id)}
                    className={`${styles.btn} ${styles.btnBlue}`}
                  >
                    Редактировать
                  </button>
                  <button
                    onClick={() => remove(user.id)}
                    className={`${styles.btn} ${styles.btnRed}`}
                  >
                    Удалить
                  </button>
                  <button
                    className={`${styles.btn} ${styles.btnPurple}`}
                    onClick={invalidate}
                  >
                    Инвалидация
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
