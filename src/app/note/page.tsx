import { RichTextEditorDemo } from "@/components/tiptap/rich-text-editor";
import {
    SignInButton,
    SignUpButton,
    SignedIn,
    SignedOut,
    UserButton,
} from "@clerk/nextjs";

export default function Page() {
    return (
        <div className="mx-auto w-full container flex flex-col justify-center items-center">
            <header className="flex justify-end items-center w-full py-3 px-6">
                <SignedOut>
                    <SignInButton />
                    <SignUpButton>
                        <button className="bg-[#6c47ff] text-ceramic-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                            Sign Up
                        </button>
                    </SignUpButton>
                </SignedOut>
                <SignedIn>
                    <UserButton />
                </SignedIn>
            </header>
            <RichTextEditorDemo className="w-full rounded-xl" />
        </div>
    );
}
