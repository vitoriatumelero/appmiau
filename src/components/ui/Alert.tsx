import type { ReactNode } from "react";
import styles from "./Alert.module.css";

interface AlertProps {
  tone?: "error" | "success";
  children: ReactNode;
}

export function Alert({ tone = "error", children }: AlertProps) {
  return (
    <p className={`${styles.alert} ${styles[tone]}`} role={tone === "error" ? "alert" : "status"}>
      {children}
    </p>
  );
}
