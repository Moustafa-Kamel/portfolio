"use client";

import { useState } from "react";

interface SocialAppPreviewProps {
  mode: "sample" | "modal";
  liked?: boolean;
  saved?: boolean;
  tab?: 0 | 1;
}

export function SocialAppPreview({
  mode,
  liked: controlledLiked,
  saved: controlledSaved,
  tab: controlledTab,
}: SocialAppPreviewProps) {
  const [localLiked, setLocalLiked] = useState(false);
  const [localSaved, setLocalSaved] = useState(false);
  const [localTab, setLocalTab] = useState<0 | 1>(0);

  const isSample = mode === "sample";
  const liked = isSample ? (controlledLiked ?? false) : localLiked;
  const saved = isSample ? (controlledSaved ?? false) : localSaved;
  const tab = isSample ? (controlledTab ?? 0) : localTab;

  return (
    <div
      className={`pf-sandbox pf-app-social-app ${
        isSample ? "is-sample" : "is-modal"
      }`}
    >
      <div className="pf-small-bar">
        <b>Social App</b>
        <button
          type="button"
          className={tab === 0 ? "pf-marked" : undefined}
          onClick={() => setLocalTab(0)}
        >
          Feed
        </button>
        <button
          type="button"
          className={tab === 1 ? "pf-marked" : undefined}
          onClick={() => setLocalTab(1)}
        >
          Saved ({Number(saved)})
        </button>
      </div>

      <div className="pf-post">
        {tab === 1 && !saved ? (
          <p style={{ padding: "1.5em 0", textAlign: "center", color: "#586373" }}>
            No saved posts yet.
          </p>
        ) : (
          <>
            <b>Weekend travels</b>
            <div className="pf-travel" role="img" aria-label="Sample travel photo" />
            <div className="pf-post-acts">
              <button
                type="button"
                className={liked ? "pf-liked" : undefined}
                aria-pressed={liked}
                onClick={() => setLocalLiked((v) => !v)}
              >
                {liked ? "♥ Liked" : "♡ Like"}
              </button>
              <button
                type="button"
                className={saved ? "pf-marked" : undefined}
                aria-pressed={saved}
                onClick={() => setLocalSaved((v) => !v)}
              >
                {saved ? "✓ Saved" : "Save post"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
