import { useTheme } from '../../hooks/useTheme';
import './index.less';

// AutoTest Platform logo, inlined as data URIs so the report HTML is
// fully self-contained (no external network fetch when the report is
// served from a local-only midscene-reports directory).
//
// Sources (from auto-test-platform/Documents/autotest-brand-assets):
// - LogoUrlLight = autotest-mark-light-blue.svg (deep blue, for light backgrounds)
// - LogoUrlDark  = autotest-mark-dark-cyan.svg  (cyan, for dark backgrounds)

const LOGO_LIGHT_DATA_URI =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idGl0bGUgZGVzYyI+CiAgPHRpdGxlIGlkPSJ0aXRsZSI+QXV0b1Rlc3QgUGxhdGZvcm0gbWFyayBsaWdodCBtb2RlPC90aXRsZT4KICA8ZGVzYyBpZD0iZGVzYyI+RGVlcCBibHVlIGdlb21ldHJpYyB3b2xmIGhlYWQgZm9yIGxpZ2h0IGJhY2tncm91bmRzLjwvZGVzYz4KICA8ZyBmaWxsPSJub25lIiBzdHJva2U9IiMwQjE0MzciIHN0cm9rZS13aWR0aD0iNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KICAgIDxwYXRoIGQ9Ik00MCA1NCBMNjkgMTggTDkxIDU3IEwxMDkgNTcgTDEzMSAxOCBMMTYwIDU0IEwxNDggMTI0IEwxMDQgMTc4IEw5NiAxNzggTDUyIDEyNCBaIi8+CiAgICA8cGF0aCBkPSJNNjkgMTggTDg0IDc2IEw1NCA2MyIvPjxwYXRoIGQ9Ik0xMzEgMTggTDExNiA3NiBMMTQ2IDYzIi8+CiAgICA8cGF0aCBkPSJNODQgNzYgTDYzIDEyMiBMOTYgMTc4Ii8+PHBhdGggZD0iTTExNiA3NiBMMTM3IDEyMiBMMTA0IDE3OCIvPgogICAgPHBhdGggZD0iTTg0IDc2IEwxMDAgOTkgTDExNiA3NiIvPjxwYXRoIGQ9Ik0xMDAgOTkgTDk2IDE3OCIvPgogICAgPHBhdGggZD0iTTYzIDEyMiBMNDIgMTAzIi8+PHBhdGggZD0iTTEzNyAxMjIgTDE1OCAxMDMiLz4KICAgIDxjaXJjbGUgY3g9IjEyMiIgY3k9IjkyIiByPSIyMCIvPjxwYXRoIGQ9Ik0xMjIgNzIgTDEzNCA5MSBMMTIyIDkyIFoiLz48cGF0aCBkPSJNMTQyIDkyIEwxMjQgMTA1IEwxMjIgOTIgWiIvPjxwYXRoIGQ9Ik0xMTMgMTA5IEwxMTYgODggTDEyMiA5MiBaIi8+CiAgICA8Y2lyY2xlIGN4PSIxMjIiIGN5PSI5MiIgcj0iNCIgZmlsbD0iIzBCMTQzNyIgc3Ryb2tlPSJub25lIi8+CiAgICA8cGF0aCBkPSJNMTM5IDE1MSBMMTQ4IDE2MCBMMTY1IDEzOCIgc3Ryb2tlPSIjMjJDNTVFIiBzdHJva2Utd2lkdGg9IjciLz4KICA8L2c+Cjwvc3ZnPgo=';

const LOGO_DARK_DATA_URI =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idGl0bGUgZGVzYyI+CiAgPHRpdGxlIGlkPSJ0aXRsZSI+QXV0b1Rlc3QgUGxhdGZvcm0gbWFyayBkYXJrIG1vZGU8L3RpdGxlPgogIDxkZXNjIGlkPSJkZXNjIj5DeWFuIGdlb21ldHJpYyB3b2xmIGhlYWQgZm9yIGRhcmsgYmFja2dyb3VuZHMuPC9kZXNjPgogIDxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzIyRDNFRSIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPgogICAgPHBhdGggZD0iTTQwIDU0IEw2OSAxOCBMOTEgNTcgTDEwOSA1NyBMMTMxIDE4IEwxNjAgNTQgTDE0OCAxMjQgTDEwNCAxNzggTDk2IDE3OCBMNTIgMTI0IFoiLz4KICAgIDxwYXRoIGQ9Ik02OSAxOCBMODQgNzYgTDU0IDYzIi8+PHBhdGggZD0iTTEzMSAxOCBMMTE2IDc2IEwxNDYgNjMiLz4KICAgIDxwYXRoIGQ9Ik04NCA3NiBMNjMgMTIyIEw5NiAxNzgiLz48cGF0aCBkPSJNMTE2IDc2IEwxMzcgMTIyIEwxMDQgMTc4Ii8+CiAgICA8cGF0aCBkPSJNODQgNzYgTDEwMCA5OSBMMTE2IDc2Ii8+PHBhdGggZD0iTTEwMCA5OSBMOTYgMTc4Ii8+CiAgICA8cGF0aCBkPSJNNjMgMTIyIEw0MiAxMDMiLz48cGF0aCBkPSJNMTM3IDEyMiBMMTU4IDEwMyIvPgogICAgPGNpcmNsZSBjeD0iMTIyIiBjeT0iOTIiIHI9IjIwIi8+PHBhdGggZD0iTTEyMiA3MiBMMTM0IDkxIEwxMjIgOTIgWiIvPjxwYXRoIGQ9Ik0xNDIgOTIgTDEyNCAxMDUgTDEyMiA5MiBaIi8+PHBhdGggZD0iTTExMyAxMDkgTDExNiA4OCBMMTIyIDkyIFoiLz4KICAgIDxjaXJjbGUgY3g9IjEyMiIgY3k9IjkyIiByPSI0IiBmaWxsPSIjMjJEM0VFIiBzdHJva2U9Im5vbmUiLz4KICAgIDxwYXRoIGQ9Ik0xMzkgMTUxIEwxNDggMTYwIEwxNjUgMTM4IiBzdHJva2U9IiMyMkM1NUUiIHN0cm9rZS13aWR0aD0iNyIvPgogIDwvZz4KPC9zdmc+Cg==';

// Exported for backwards compat — default to the light variant.
export const LogoUrl = LOGO_LIGHT_DATA_URI;
const LogoUrlLight = LOGO_LIGHT_DATA_URI;
const LogoUrlDark = LOGO_DARK_DATA_URI;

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
      <span className="logo-text">AutoTest Platform</span>
    </div>
  );
};
