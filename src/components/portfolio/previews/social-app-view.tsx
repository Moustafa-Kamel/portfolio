
export interface SocialAppPreviewProps {
  mode: "sample" | "modal";
  liked?: boolean;
  saved?: boolean;
  tab?: 0 | 1;
}

export function SocialAppView({
  mode,
  liked = false,
  saved = false,
  tab = 0,
  setLocalLiked,
  setLocalSaved,
  setLocalTab,
}: SocialAppPreviewProps & {
  setLocalLiked?: React.Dispatch<React.SetStateAction<boolean>>;
  setLocalSaved?: React.Dispatch<React.SetStateAction<boolean>>;
  setLocalTab?: React.Dispatch<React.SetStateAction<0 | 1>>;
}) {
  const isSample = mode === "sample";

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
          onClick={isSample ? undefined : () => setLocalTab?.(0)}
        >
          Feed
        </button>
        <button
          type="button"
          className={tab === 1 ? "pf-marked" : undefined}
          onClick={isSample ? undefined : () => setLocalTab?.(1)}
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
                onClick={isSample ? undefined : () => setLocalLiked?.((v) => !v)}
              >
                {liked ? "♥ Liked" : "♡ Like"}
              </button>
              <button
                type="button"
                className={saved ? "pf-marked" : undefined}
                aria-pressed={saved}
                onClick={isSample ? undefined : () => setLocalSaved?.((v) => !v)}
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
