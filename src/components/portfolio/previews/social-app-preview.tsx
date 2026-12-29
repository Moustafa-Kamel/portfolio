"use client";

import { useState } from "react";
import { SocialAppView, type SocialAppPreviewProps } from "./social-app-view";

export function SocialAppPreview(props: SocialAppPreviewProps) {
  return props.mode === "sample" ? <SocialAppView {...props} /> : <InteractiveSocialApp />;
}

function InteractiveSocialApp() {
  const [localLiked, setLocalLiked] = useState(false);
  const [localSaved, setLocalSaved] = useState(false);
  const [localTab, setLocalTab] = useState<0 | 1>(0);

  return (
    <SocialAppView
      mode="modal"
      liked={localLiked}
      saved={localSaved}
      tab={localTab}
      setLocalLiked={setLocalLiked}
      setLocalSaved={setLocalSaved}
      setLocalTab={setLocalTab}
    />
  );
}
