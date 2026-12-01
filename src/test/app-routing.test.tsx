import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { getRouter } from "@/router";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each(["/about", "/services", "/gallery", "/contact"])("matches the static page at %s on a direct visit", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
  });

  it.each(["/", "/about", "/services", "/gallery", "/contact"])("preserves the prerender directory URL for %s without a canonical redirect", (path) => {
    const router = getRouter();
    const directoryPath = path === "/" ? path : `${path}/`;
    expect(router.buildLocation({ to: directoryPath }).href).toBe(directoryPath);
    expect(router.buildLocation({ to: path }).href).toBe(path);
    expect(router.matchRoutes(directoryPath).at(-1)?.routeId).toBe(path);
  });
});
