import mLetter from "../assets/mletter.jpg";
import goForthBtn from "../assets/goforth.png";

// ============================================================
// intropage
// ============================================================

export default function IntroPage({ leaving, onStart }) {
  return (
    <main
      onClick={onStart}
      className="grid h-full w-full cursor-pointer select-none place-items-center p-6"
    >
      <div
        className={`flex flex-col items-center text-center transition-all duration-500 ${
          leaving ? "-translate-y-6 opacity-0" : ""
        }`}
      >
        <h1 className="sigItems flex flex-wrap items-baseline justify-center text-4xl leading-none sm:text-7xl">
          <span className="inline-flex items-baseline">
            <img
              src={mLetter}
              alt="M"
              className="mr-1.5 inline-block h-[1.75em] w-[1.75em] translate-y-[0.35em] rounded-md object-cover shadow-sm"
            />
            <span>ete</span>
          </span>

          <span className="ml-2.5 sm:ml-4">The Candidats.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-sm text-center font-bold text-[color:var(--text-muted)]">
          Fynde love on the wey to Caunterbury.
        </p>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onStart();
          }}
          className="relative mt-8 inline-grid place-items-center bg-transparent p-0 transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none"
        >
          <img
            src={goForthBtn}
            alt="Go forth"
            draggable={false}
            className="h-16 w-auto object-contain sm:h-20"
          />
          <span className="sigItems pointer-events-none absolute inset-0 grid place-items-center text-xl text-[color:var(--color-3)] drop-shadow sm:text-2xl">
            Go forth
          </span>
        </button>
      </div>
    </main>
  );
}
