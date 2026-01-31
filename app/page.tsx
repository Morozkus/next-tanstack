import { XStack } from "@/src/ui";
import Link from "next/link";

export default function Home() {
  return (
    <XStack
      height={"100dvh"}
      justifyContent="space-between"
      alignItems="center"
      gap={48}
    >
      <XStack
        height={"100%"}
        flex={1}
        border={"12px dashed black"}
        justifyContent="center"
        alignItems="center"
      >
        <Link href={"/UserList"}>
          <h1 style={{ fontSize: 128 }}>User list</h1>
        </Link>
      </XStack>

      <XStack
        height={"100%"}
        flex={1}
        border={"12px dashed black"}
        justifyContent="center"
        alignItems="center"
      >
        <Link href={"/PostInfiniteList"}>
          <h1 style={{ fontSize: 128 }}>Post Infinite list</h1>
        </Link>
      </XStack>
    </XStack>
  );
}
