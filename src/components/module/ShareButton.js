
"use client";

import { useEffect, useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { LuShare2 } from "react-icons/lu";
import styles from "@/components/module/ShareButton.module.css";

function ShareButton() {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  return (
    <CopyToClipboard
      text={url}
      onCopy={() => setCopied(true)}
    >
      <div className={styles.container}>
        <LuShare2 />
        <button>
          {copied ? "لینک کپی شد" : "اشتراک گذاری"}
        </button>
      </div>
    </CopyToClipboard>
  );
}

export default ShareButton;