import { beforeEach, describe, expect, it, vi } from "vitest";

const { insert, from } = vi.hoisted(() => {
  const insert = vi.fn();
  return { insert, from: vi.fn(() => ({ insert })) };
});

vi.mock("@/integrations/supabase/client", () => ({ supabase: { from } }));

import { submitContact } from "@/lib/contact";

describe("Browser contact submissions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    insert.mockResolvedValue({ error: null });
  });

  it("saves the submitted fields directly through the browser client", async () => {
    await submitContact({ name: " Static hosting test ", dog: "test@example.invalid", training: "1x trénink", message: "FTP test" });
    expect(from).toHaveBeenCalledWith("contact_submissions");
    expect(insert).toHaveBeenCalledWith({ name: "Static hosting test", dog_name: "test@example.invalid", training: "1x trénink", message: "FTP test" });
  });

  it("reports a failed insert instead of a successful submission", async () => {
    insert.mockResolvedValue({ error: { message: "Unavailable" } });
    await expect(submitContact({ name: "Static hosting test" })).rejects.toThrow("Contact submission failed");
  });

  it("rejects an empty name before making a database request", async () => {
    await expect(submitContact({ name: " " })).rejects.toThrow();
    expect(insert).not.toHaveBeenCalled();
  });
});