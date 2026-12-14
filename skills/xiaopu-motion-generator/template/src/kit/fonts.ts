/** 本地字体加载（yu 本地适配版）：原版走 Google Fonts 远程分片，Muse VM 的 Chromium
 * 直连 fonts.gstatic.com 被 SSL 拦截，改为加载 template 自带 public/library/fonts 的本地 TTF。
 * 字体文件与原版同族：Noto Serif SC / Noto Sans SC / JetBrains Mono / Playfair Display。 */
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

export const FONT_FAMILIES = {
  serif: 'Noto Serif SC',
  sans: 'Noto Sans SC',
  mono: 'JetBrains Mono',
  display: 'Playfair Display',
} as const;

export const FONT_LOAD_PLAN = [] as const;

export type FontLoadState = 'idle' | 'loading' | 'loaded' | 'error';
export type FontsStatus = {
  state: FontLoadState;
  expectedFaces: number;
  loadedFaces: number;
  error: string | null;
};
export type FontLoadOptions = {text?: string; timeoutMs?: number};

let status: FontsStatus = {state: 'idle', expectedFaces: 5, loadedFaces: 0, error: null};
let promise: Promise<void> | null = null;

export const getFontsStatus = (): FontsStatus => ({...status});

const FACES: Array<{family: string; file: string; weight: string; style: string}> = [
  {family: FONT_FAMILIES.serif, file: 'library/fonts/NotoSerifSC/NotoSerifSC-VF.ttf', weight: '100 900', style: 'normal'},
  {family: FONT_FAMILIES.sans, file: 'library/fonts/NotoSansSC/NotoSansSC-VF.ttf', weight: '100 900', style: 'normal'},
  {family: FONT_FAMILIES.mono, file: 'library/fonts/JetBrainsMono/JetBrainsMono-VF.ttf', weight: '100 800', style: 'normal'},
  {family: FONT_FAMILIES.display, file: 'library/fonts/PlayfairDisplay/PlayfairDisplay-VF.ttf', weight: '400 900', style: 'normal'},
  {family: FONT_FAMILIES.display, file: 'library/fonts/PlayfairDisplay/PlayfairDisplay-Italic.ttf', weight: '400 900', style: 'italic'},
];

export const loadFonts = (_options: FontLoadOptions = {}): Promise<void> => {
  if (promise) return promise;
  status = {...status, state: 'loading'};
  const handle = delayRender('load-local-fonts');
  promise = (async () => {
    try {
      await Promise.all(
        FACES.map(async (f) => {
          const face = new FontFace(f.family, `url(${staticFile(f.file)})`, {
            weight: f.weight,
            style: f.style,
          });
          await face.load();
          document.fonts.add(face);
        }),
      );
      status = {state: 'loaded', expectedFaces: FACES.length, loadedFaces: FACES.length, error: null};
      continueRender(handle);
    } catch (e) {
      status = {...status, state: 'error', error: String(e)};
      cancelRender(e instanceof Error ? e : new Error(String(e)));
    }
  })();
  return promise;
};

export const fontsReady = loadFonts;
