import { Buffer } from "buffer";
// @ts-ignore
import process from "process/browser";

if (typeof window !== "undefined") {
  window.Buffer = Buffer;
  window.process = process;
  window.global = window;
}
