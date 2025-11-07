"use client";

import { Transition } from "@headlessui/react";
import { Fragment, useEffect } from "react";

export interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  variant?: "success" | "error";
}

interface ToastContainerProps {
  messages: ToastMessage[];
  onDismiss: (id: number) => void;
}

const variantClasses: Record<NonNullable<ToastMessage["variant"]>, string> = {
  success: "border-green-500 bg-green-50 text-green-900",
  error: "border-red-500 bg-red-50 text-red-900"
};

export function ToastContainer({ messages, onDismiss }: ToastContainerProps) {
  useEffect(() => {
    if (messages.length === 0) {
      return;
    }

    const timers = messages.map((message) =>
      setTimeout(() => onDismiss(message.id), 3200)
    );

    return () => {
      for (const timer of timers) {
        clearTimeout(timer);
      }
    };
  }, [messages, onDismiss]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-2">
      {messages.map((message) => (
        <Transition
          key={message.id}
          show
          as={Fragment}
          enter="transition ease-out duration-200"
          enterFrom="opacity-0 -translate-y-2"
          enterTo="opacity-100 translate-y-0"
          leave="transition ease-in duration-150"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 -translate-y-2"
        >
          <div
            className={`pointer-events-auto w-11/12 max-w-md rounded-xl border px-4 py-3 shadow-lg ${variantClasses[message.variant ?? "success"]}`}
          >
            <p className="font-semibold">{message.title}</p>
            {message.description ? (
              <p className="text-sm text-slate-700">{message.description}</p>
            ) : null}
          </div>
        </Transition>
      ))}
    </div>
  );
}

