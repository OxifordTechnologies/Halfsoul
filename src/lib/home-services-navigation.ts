export const HOME_SERVICES_RETURN_HASH = "#from-home-services";

const HOME_SERVICES_SOURCE_SCROLL_KEY = "home-services-source-scroll";
const HOME_SERVICES_RETURN_SCROLL_KEY = "home-services-return-scroll";

export function saveHomeServicesScroll() {
  window.sessionStorage.setItem(
    HOME_SERVICES_SOURCE_SCROLL_KEY,
    String(window.scrollY)
  );
}

export function queueHomeServicesScrollRestore() {
  const scrollY = window.sessionStorage.getItem(
    HOME_SERVICES_SOURCE_SCROLL_KEY
  );
  if (scrollY === null) return false;

  window.sessionStorage.removeItem(HOME_SERVICES_SOURCE_SCROLL_KEY);
  window.sessionStorage.setItem(HOME_SERVICES_RETURN_SCROLL_KEY, scrollY);
  return true;
}

export function restoreHomeServicesScroll() {
  const savedScrollY = window.sessionStorage.getItem(
    HOME_SERVICES_RETURN_SCROLL_KEY
  );
  if (savedScrollY === null) return false;

  window.sessionStorage.removeItem(HOME_SERVICES_RETURN_SCROLL_KEY);
  const scrollY = Number(savedScrollY);
  if (!Number.isFinite(scrollY)) return false;

  const html = document.documentElement;
  const previousScrollBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, scrollY);
  html.style.scrollBehavior = previousScrollBehavior;
  return true;
}
