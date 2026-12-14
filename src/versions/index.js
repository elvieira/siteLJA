/**
 * Módulo Central de Versões da Comunidade
 *
 * Integra o registro configurável (registry.js) com o carregador remoto (loader.js).
 */

export * from "./registry.js";
export * from "./loader.js";

import { registeredVersions } from "./registry.js";
import {
  loadCommunityVersion,
  loadAllCommunityVersions,
  parseColor,
  hexToRgba,
  hexToRgbString,
  getBadgeStyle,
  getVersionThemeStyles,
} from "./loader.js";

export { parseColor, getBadgeStyle };

/**
 * Retorna a configuração de uma versão a partir de seu slug
 */
export function getRegisteredVersion(slug) {
  if (!slug) return null;
  return (
    registeredVersions.find(
      (v) => v.slug.toLowerCase() === slug.toLowerCase(),
    ) || null
  );
}

/**
 * Retorna apenas as versões ativas no registry
 */
export function getActiveVersions() {
  return registeredVersions.filter(
    (v) => v.enabled !== false && v.repo && v.repo.trim() !== "",
  );
}

/**
 * Nome do asset já indica 64 bits (x86_64, x64, amd64...)?
 * Usado para não confundir "x86_64" com "x86" (32-bit).
 */
function isAsset64Bit(name) {
  const n = String(name || "").toLowerCase();
  return (
    n.includes("x86_64") ||
    n.includes("x86-64") ||
    n.includes("amd64") ||
    n.includes("x64")
  );
}

/**
 * Detecta a arquitetura a partir do nome do asset publicado na release.
 * Retorna "universal" | "arm64" | "amd64" | "32-bit" | null
 */
export function detectAssetArch(name) {
  const n = String(name || "").toLowerCase();
  if (!n) return null;
  if (n.includes("universal")) return "universal";
  if (
    n.includes("arm64") ||
    n.includes("aarch64") ||
    /(^|[-_.])arm([-_.]|$)/.test(n)
  ) {
    return "arm64";
  }
  if (n.includes("amd64")) return "amd64";
  if (
    !isAsset64Bit(n) &&
    (n.includes("ia32") ||
      n.includes("i386") ||
      n.includes("i686") ||
      n.includes("x86") ||
      n.includes("32bit") ||
      n.includes("32-bit"))
  ) {
    return "32-bit";
  }
  return null;
}

/**
 * Detecta a plataforma a partir de marcadores no nome do asset
 * (ex.: "-mac-", "macos", "darwin", "osx", "-linux-", "-win-", "windows").
 * Retorna "mac" | "linux" | "windows" | null.
 */
export function detectAssetPlatform(name) {
  const n = String(name || "").toLowerCase();
  if (!n) return null;

  if (
    /(^|[-_.])(mac|macos|darwin|osx)([-_.]|$)/.test(n) ||
    n.endsWith(".app.tar.gz") ||
    n.endsWith(".app.tar.xz")
  ) {
    return "mac";
  }

  if (/(^|[-_.])linux([-_.]|$)/.test(n)) {
    return "linux";
  }

  if (/(^|[-_.])(win|win32|win64|windows)([-_.]|$)/.test(n)) {
    return "windows";
  }

  return null;
}

/**
 * Arquitetura padrão quando o nome do asset não indica nenhuma.
 */
export const ARCH_DEFAULTS = {
  linux: "x86_64",
  mac: "intel",
  windows: "x64",
  exe: "x64",
  msi: "x64",
  appimage: "x86_64",
  deb: "x86_64",
  rpm: "x86_64",
  "tar.gz": "x86_64",
  "tar.xz": "x86_64",
  flatpak: "x86_64",
  snap: "x86_64",
  dmg: "intel",
  pkg: "intel",
};

/**
 * Monta o rótulo do botão de download no formato:
 * [versão].[extensão] (arquitetura) — ex.: "v1.2.0 (Beta).deb (x86_64)".
 */
export function buildDownloadLabel({ version, ext, arch, portable } = {}) {
  const v = String(version || "").trim();
  const prefix = v ? `${v}.` : ".";
  const archSuffix = arch ? ` (${arch})` : "";
  const portableSuffix = portable ? " (portátil)" : "";
  return `${prefix}${ext}${archSuffix}${portableSuffix}`;
}

const ARCH_DISPLAY_LABELS = {
  x64: "64-bit (x64)",
  x86_64: "x86_64",
  amd64: "amd64",
  arm64: "ARM64",
  "32-bit": "32-bit",
  universal: "Universal (Intel & Apple Silicon)",
  intel: "Intel (x64)",
};

/**
 * Monta título amigável e subtítulo técnico discreto para os botões de download.
 */
export function buildDownloadDisplay({ version, ext, arch, portable } = {}) {
  const lowerExt = String(ext || "").toLowerCase();
  const v = String(version || "").trim();
  const archLabel = ARCH_DISPLAY_LABELS[arch] || arch || "";

  let title = `Baixar (.${ext})`;
  if (lowerExt === "exe") {
    title = portable ? "Versão portátil (.exe)" : "Instalador (.exe)";
  } else if (lowerExt === "msi") {
    title = "Instalador MSI (.msi)";
  } else if (lowerExt === "dmg") {
    title = "Instalador macOS (.dmg)";
  } else if (lowerExt === "pkg") {
    title = "Pacote macOS (.pkg)";
  } else if (lowerExt === "appimage") {
    title = "AppImage (Universal)";
  } else if (lowerExt === "deb") {
    title = "Ubuntu / Debian";
  } else if (lowerExt === "rpm") {
    title = "Fedora / openSUSE";
  } else if (lowerExt === "flatpak") {
    title = "Flatpak";
  } else if (lowerExt === "snap") {
    title = "Snap";
  } else if (lowerExt === "tar.gz" || lowerExt === "tar.xz") {
    title = "Arquivo compactado";
  }

  const parts = [];
  if (["deb", "rpm", "appimage", "flatpak", "snap", "tar.gz", "tar.xz"].includes(lowerExt)) {
    parts.push(`.${ext}`);
  }
  if (archLabel) {
    parts.push(
      lowerExt === "dmg" || lowerExt === "pkg"
        ? arch === "arm64"
          ? "Apple Silicon (ARM64)"
          : archLabel
        : archLabel,
    );
  }
  if (portable) parts.push("Portátil");
  if (v) parts.push(v);

  return {
    title,
    subtitle: parts.join(" • "),
    label: buildDownloadLabel({ version, ext, arch, portable }),
  };
}

/**
 * Retorna os links de download estruturados por plataforma,
 * priorizando os assets reais da release mais recente do GitHub.
 */
export function getVersionDownloads(versionData, $t) {
  const t = (key) => {
    const res = $t ? $t(key) : key;
    return res !== key ? res : null;
  };
  // Texto que cada app pode sobrescrever no próprio community/<idioma>.json
  // (ex.: dl_mac_desc, quando o app exige uma versão de macOS diferente).
  const appText = (key) =>
    (versionData?.slug && t(`community_versions.${versionData.slug}.${key}`)) ||
    t(`community_versions.${key}`);

  const releases = versionData?.releases || [];
  const latestRelease = releases.length > 0 ? releases[0] : null;
  const rawAssets = latestRelease?.assets || [];
  const fallbackUrl =
    versionData?.releasesUrl ||
    (versionData?.repo
      ? `https://github.com/${versionData.repo}/releases`
      : "https://github.com/louvorja");

  // Versão exibida nos rótulos dos botões (tag completa, com o estágio quando houver)
  const versionTag = (
    versionData?.versionTag ||
    latestRelease?.tag_name ||
    ""
  ).trim();

  // Rótulo padrão: título amigável + subtítulo técnico discreto
  const makeDisplay = (assetName, ext, platform, portable = false) =>
    buildDownloadDisplay({
      version: versionTag,
      ext,
      arch: detectAssetArch(assetName) || ARCH_DEFAULTS[platform],
      portable,
    });

  // Extensões e sufixos ignorados (metadados de update, checksums, assinaturas, zips)
  const IGNORED_EXTENSIONS = [
    ".blockmap",
    ".yml",
    ".yaml",
    ".sha256",
    ".sha512",
    ".md5",
    ".sig",
    ".asc",
    ".txt",
    ".json",
    ".zip",
  ];

  // 1. Filtrar apenas assets executáveis/instaladores reais da release
  const validAssets = rawAssets.filter((asset) => {
    if (!asset || !asset.name) return false;
    const lower = asset.name.toLowerCase();
    return !IGNORED_EXTENSIONS.some((ext) => lower.endsWith(ext));
  });

  const formatSize = (bytes) => {
    if (!bytes || isNaN(bytes)) return "";
    return (bytes / (1024 * 1024)).toFixed(0) + " MB";
  };

  const linuxLinks = [];
  const macLinks = [];
  const winLinks = [];

  // 2. Percorrer TODOS os arquivos da release mais recente e classificar por extensão
  validAssets.forEach((asset) => {
    const name = asset.name;
    const lower = name.toLowerCase();
    const size = formatSize(asset.size);
    const url = asset.browser_download_url;

    // LINUX
    if (lower.endsWith(".appimage")) {
      linuxLinks.push({
        ...makeDisplay(name, "AppImage", "linux"),
        ext: "appimage",
        arch: detectAssetArch(name) || ARCH_DEFAULTS.linux,
        icon: "fa fa-download",
        size,
        url,
      });
    } else if (lower.endsWith(".deb")) {
      linuxLinks.push({
        ...makeDisplay(name, "deb", "linux"),
        ext: "deb",
        arch: detectAssetArch(name) || ARCH_DEFAULTS.linux,
        icon: "fa fa-download",
        size,
        url,
      });
    } else if (lower.endsWith(".rpm")) {
      linuxLinks.push({
        ...makeDisplay(name, "rpm", "linux"),
        ext: "rpm",
        arch: detectAssetArch(name) || ARCH_DEFAULTS.linux,
        icon: "fa fa-download",
        size,
        url,
      });
    } else if (lower.endsWith(".tar.gz") || lower.endsWith(".tar.xz")) {
      const ext = lower.endsWith(".tar.gz") ? "tar.gz" : "tar.xz";
      const platform = detectAssetPlatform(name) || "linux";

      if (platform === "mac") {
        const isUniversal = lower.includes("universal");
        const isArm =
          !isUniversal &&
          (lower.includes("arm64") ||
            lower.includes("aarch64") ||
            lower.includes("apple"));
        const arch = isUniversal ? "universal" : isArm ? "arm64" : "intel";

        macLinks.push({
          ...buildDownloadDisplay({ version: versionTag, ext, arch }),
          ext,
          arch,
          isUniversal,
          isArm,
          isUpdateArchive: true,
          icon: "fa fa-apple",
          size,
          url,
        });
      } else if (platform === "windows") {
        const arch = detectAssetArch(name) || ARCH_DEFAULTS.windows;
        winLinks.push({
          ...buildDownloadDisplay({ version: versionTag, ext, arch }),
          ext,
          arch,
          icon: "fa fa-download",
          size,
          url,
        });
      } else {
        linuxLinks.push({
          ...makeDisplay(name, ext, "linux"),
          ext: "tar",
          arch: detectAssetArch(name) || ARCH_DEFAULTS.linux,
          icon: "fa fa-download",
          size,
          url,
        });
      }
    } else if (lower.endsWith(".flatpak") || lower.endsWith(".snap")) {
      const ext = lower.endsWith(".flatpak") ? "flatpak" : "snap";
      linuxLinks.push({
        ...makeDisplay(name, ext, "linux"),
        ext,
        arch: detectAssetArch(name) || ARCH_DEFAULTS.linux,
        icon: "fa fa-download",
        size,
        url,
      });
    }

    // MACOS
    else if (lower.endsWith(".dmg") || lower.endsWith(".pkg")) {
      // Universal: um instalador só, que roda nativo em Intel e em Apple Silicon.
      const isUniversal = lower.includes("universal");
      const isArm =
        !isUniversal &&
        (lower.includes("arm64") ||
          lower.includes("aarch64") ||
          lower.includes("apple"));
      const ext = lower.endsWith(".dmg") ? "dmg" : "pkg";
      const arch = isUniversal ? "universal" : isArm ? "arm64" : "intel";

      macLinks.push({
        ...buildDownloadDisplay({ version: versionTag, ext, arch }),
        ext,
        arch,
        isUniversal,
        isArm,
        icon: "fa fa-apple",
        size,
        url,
      });
    }

    // WINDOWS
    else if (lower.endsWith(".exe")) {
      const isPortable = lower.includes("portable");
      const arch = detectAssetArch(name) || ARCH_DEFAULTS.windows;

      winLinks.push({
        ...buildDownloadDisplay({
          version: versionTag,
          ext: "exe",
          arch,
          portable: isPortable,
        }),
        ext: "exe",
        arch,
        icon: "fa fa-download",
        size,
        url,
      });
    } else if (lower.endsWith(".msi")) {
      const arch = detectAssetArch(name) || ARCH_DEFAULTS.msi;
      winLinks.push({
        ...buildDownloadDisplay({ version: versionTag, ext: "msi", arch }),
        ext: "msi",
        arch,
        icon: "fa fa-download",
        size,
        url,
      });
    }
  });

  const platforms = [];

  // 3. Montar card do Linux sob demanda (somente se houver pacotes Linux)
  if (linuxLinks.length > 0) {
    // Ordenar links: AppImage -> deb -> rpm -> outros
    const order = { appimage: 1, deb: 2, rpm: 3, tar: 4, flatpak: 5, snap: 6 };
    linuxLinks.sort((a, b) => (order[a.ext] || 99) - (order[b.ext] || 99));

    const badges = [...new Set(linuxLinks.map((l) => l.ext))];
    platforms.push({
      key: "linux",
      icon: "fa fa-linux",
      title: t("community_versions.dl_linux_title") || "Linux (64-bit)",
      badge: badges.join(" • ") || "x86_64",
      desc:
        appText("dl_linux_desc") ||
        "Ubuntu, Debian, Fedora, Arch, Linux Mint, openSUSE, RedHat e derivadas.",
      links: linuxLinks,
    });
  }

  // 4. Montar card do macOS sob demanda (somente se houver pacotes macOS)
  // Se houver .dmg ou .pkg, prioriza os instaladores oficiais e oculta pacotes de auto-update (.tar.gz / .tar.xz)
  const hasDmgOrPkg = macLinks.some((l) => l.ext === "dmg" || l.ext === "pkg");
  const filteredMacLinks = hasDmgOrPkg
    ? macLinks.filter((l) => !l.isUpdateArchive)
    : macLinks;

  if (filteredMacLinks.length > 0) {
    // Ordenar: Universal primeiro, depois Intel, depois Apple Silicon
    filteredMacLinks.sort((a, b) => {
      if (a.isUniversal && !b.isUniversal) return -1;
      if (!a.isUniversal && b.isUniversal) return 1;
      return a.isArm ? 1 : -1;
    });

    const hasUniversal = filteredMacLinks.some((l) => l.isUniversal);
    const hasArm = filteredMacLinks.some((l) => l.isArm);
    const hasIntel = filteredMacLinks.some((l) => !l.isArm && !l.isUniversal);
    let badge = "macOS";
    if (hasUniversal || (hasArm && hasIntel)) badge = "Intel & ARM64";
    else if (hasArm) badge = "Apple Silicon";
    else if (hasIntel) badge = "Intel (x86_64)";

    platforms.push({
      key: "mac",
      icon: "fa fa-apple",
      title: t("community_versions.dl_mac_title") || "macOS",
      badge,
      desc:
        appText("dl_mac_desc") ||
        "Compatível com macOS 11 Big Sur ou superior.",
      links: filteredMacLinks,
    });
  }

  // 5. Montar card do Windows sob demanda (somente se houver pacotes Windows)
  if (winLinks.length > 0) {
    platforms.push({
      key: "windows",
      icon: "fa fa-windows",
      title: t("community_versions.dl_win_title") || "Windows (64-bit)",
      badge: "64-bit (x64)",
      desc: appText("dl_win_desc") || "Compatível com Windows 10 e Windows 11.",
      links: winLinks,
    });
  }

  // 6. Se não houver nenhum instalador publicado, exibe card informativo para o repositório
  if (platforms.length === 0) {
    platforms.push({
      key: "fallback",
      icon: "fa fa-github",
      title: "Repositório Oficial",
      badge: "Código Fonte",
      desc: "Nenhum instalador pronto encontrado nesta versão. Acesse o repositório para baixar o código fonte ou compilar manualmente.",
      links: [
        {
          label: "Acessar Repositório (GitHub)",
          icon: "fa fa-external-link",
          size: "Ver",
          url: fallbackUrl,
        },
      ],
    });
  }

  return platforms;
}

/**
 * Detecta o sistema operacional e arquitetura do usuário no navegador.
 * Retorna { os: 'windows' | 'mac' | 'linux' | null, arch: 'arm' | 'intel' | null }
 */
export function detectUserPlatform() {
  if (typeof window === "undefined" || !navigator) {
    return { os: null, arch: null };
  }

  const ua = (navigator.userAgent || "").toLowerCase();
  const platform = (
    navigator.userAgentData?.platform ||
    navigator.platform ||
    ""
  ).toLowerCase();

  let os = null;
  let arch = null;

  if (platform.includes("win") || ua.includes("windows")) {
    os = "windows";
    arch = ua.includes("arm64") || ua.includes("aarch64") ? "arm" : "x64";
  } else if (
    platform.includes("mac") ||
    ua.includes("macintosh") ||
    ua.includes("mac os")
  ) {
    os = "mac";
    let isArm = false;
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (gl) {
        const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
        if (debugInfo) {
          const renderer =
            gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || "";
          isArm = renderer.includes("Apple");
        }
      }
    } catch {}
    arch = isArm ? "arm" : "intel";
  } else if (
    platform.includes("linux") ||
    ua.includes("linux") ||
    ua.includes("x11")
  ) {
    os = "linux";
    arch = ua.includes("arm64") || ua.includes("aarch64") ? "arm" : "x64";
  }

  return { os, arch };
}

export default {
  registeredVersions,
  getRegisteredVersion,
  getActiveVersions,
  loadCommunityVersion,
  loadAllCommunityVersions,
  getVersionDownloads,
  detectUserPlatform,
  parseColor,
  getBadgeStyle,
  hexToRgba,
  hexToRgbString,
  getVersionThemeStyles,
};
