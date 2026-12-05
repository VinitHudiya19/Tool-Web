import TextToolPage from "@/components/text/TextToolPage";
import { buildTextToolMetadata } from "@/lib/text/metadata";
import TypingTest from "./TypingTest";

export const metadata = buildTextToolMetadata("typing-test");

export default function TypingTestPage() {
  return (
    <TextToolPage slug="typing-test">
      <TypingTest />
    </TextToolPage>
  );
}
