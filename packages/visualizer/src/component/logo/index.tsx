import { useTheme } from '../../hooks/useTheme';
import './index.less';

// AutoTest Platform logo, inlined as a data URI so the report HTML is
// fully self-contained (no external network fetch when the report is
// served from a local-only midscene-reports directory).
//
// Source: public/favicon.svg in the auto-test-platform repo
// (purple gradient + white check, theme-agnostic — same asset for light/dark).
//
// To swap later, replace the base64 payload below; no other code changes needed.
const AUTO_TEST_LOGO_DATA_URI =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojNjY3ZWVhIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6Izc2NGJhMiIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0idXJsKCNnKSIvPgogIDxwYXRoIGQ9Ik05IDE2LjVsNC41IDQuNSA5LTkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4=';

export const LogoUrl = AUTO_TEST_LOGO_DATA_URI;
const LogoUrlLight = AUTO_TEST_LOGO_DATA_URI;
const LogoUrlDark = AUTO_TEST_LOGO_DATA_URI;

export const Logo = ({ hideLogo = false }: { hideLogo?: boolean }) => {
  const { isDarkMode } = useTheme();

  if (hideLogo) {
    return null;
  }

  const logoSrc = isDarkMode ? LogoUrlDark : LogoUrlLight;

  return (
    <div className="logo">
      <a href="/" target="_blank" rel="noreferrer">
        <img alt="AutoTest Platform Logo" src={logoSrc} />
      </a>
    </div>
  );
};
