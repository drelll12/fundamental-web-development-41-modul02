export default function IdeaSection() {
  return (
    <section id="idea" className="idea-section">
      <div className="container idea-grid">
        <div className="idea-text">
          <h2 className="section-heading-lg">HELLO</h2>
          <p className="idea-lead">
            I am equally happy working across both print and digital media
          </p>
          <p className="idea-body">
            Sample text. Click to select the text box. Click again or double
            click to start editing the text.
          </p>
          <a href="#capabilities" className="btn btn-outline">
            READ MORE
          </a>
          <p className="credit-link">
            Image from <a href="#freepik">Freepik</a>
          </p>
        </div>

        <div className="idea-visual">
          <span className="idea-script">idea</span>
          <svg
            className="bulb-icon"
            viewBox="0 0 220 240"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="#222222" strokeWidth="4" strokeLinecap="round">
              <line x1="36" y1="76" x2="54" y2="86" />
              <line x1="56" y1="42" x2="70" y2="56" />
              <line x1="110" y1="22" x2="110" y2="42" />
              <line x1="164" y1="42" x2="150" y2="56" />
              <line x1="184" y1="76" x2="166" y2="86" />
              <line x1="28" y1="116" x2="48" y2="116" />
              <line x1="192" y1="116" x2="172" y2="116" />
            </g>
            <path
              d="M110 56C77 56 56 80 56 110C56 129 66 142 77 154C84 162 88 169 89 178H131C132 169 136 162 143 154C154 142 164 129 164 110C164 80 143 56 110 56Z"
              fill="#f7f7f7"
              stroke="#222222"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path
              d="M96 178V122C96 114 104 114 104 122C104 130 110 130 110 122C110 114 116 114 116 122C116 130 124 130 124 122V178"
              fill="#e8c83c"
              stroke="#222222"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="91"
              y="178"
              width="38"
              height="10"
              rx="3"
              fill="#f7f7f7"
              stroke="#222222"
              strokeWidth="4"
            />
            <rect
              x="94"
              y="188"
              width="32"
              height="9"
              rx="3"
              fill="#e8c83c"
              stroke="#222222"
              strokeWidth="4"
            />
            <path
              d="M98 197H122L116 208H104L98 197Z"
              fill="#f7f7f7"
              stroke="#222222"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}