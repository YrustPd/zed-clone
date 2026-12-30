import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

interface RouterContextValue {
  pathname: string;
  search: string;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: "/",
  search: "",
  hash: "",
  navigate: () => {},
});

function normalizePath(p: string): string {
  if (!p || p === "/") return "/";
  const cleaned = p.split("?")[0].split("#")[0];
  return cleaned.endsWith("/") && cleaned.length > 1 ? cleaned.slice(0, -1) : cleaned;
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [loc, setLoc] = useState(() => ({
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  }));

  useEffect(() => {
    const onPopState = () => {
      setLoc({
        pathname: normalizePath(window.location.pathname),
        search: window.location.search,
        hash: window.location.hash,
      });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to.startsWith("#")) {
      const id = to.slice(1);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", `${window.location.pathname}${to}`);
        setLoc((prev) => ({ ...prev, hash: to }));
      }
      return;
    }

    const url = new URL(to, window.location.origin);
    const nextPath = normalizePath(url.pathname);
    const full = `${url.pathname}${url.search}${url.hash}`;
    if (full !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.pushState(null, "", full);
    }
    setLoc({ pathname: nextPath, search: url.search, hash: url.hash });

    if (url.hash) {
      setTimeout(() => {
        const el = document.getElementById(url.hash.slice(1));
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ ...loc, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const isExternal = /^https?:\/\//.test(to) || /^mailto:/.test(to);

  if (isExternal) {
    return (
      <a href={to} target="_blank" rel="noreferrer" onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        ) {
          return;
        }
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
