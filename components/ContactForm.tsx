import Icons from "./Icons";
import Reveal from "./Reveal";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import React from "react";
import { cn } from "@/lib/utils";
import { EMAIL } from "@/lib/site";

const productSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, {
      message: "First name must be at least 2 characters long",
    })
    .max(50, {
      message: "First name must be at most 50 characters long",
    }),
  lastName: z.string().trim().max(50, {
    message: "Last name must be at most 50 characters long",
  }),
  message: z
    .string()
    .min(10, {
      message: "Message must be at least 10 characters long",
    })
    .max(500, {
      message: "Message must be at most 500 characters long",
    }),
  email: z.string().email({
    message: "Please enter a valid email",
  }),
});

export default function Contact() {
  const [notification, setNotification] = React.useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const form = useForm<z.infer<typeof productSchema>>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      message: "",
      email: "",
    },
  });

  async function onSubmit(values: z.infer<typeof productSchema>) {
    const { firstName, lastName, email, message } = values;
    const name = `${firstName} ${lastName}`.trim();
    setNotification(null);
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        body: JSON.stringify({
          name,
          email,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      form.reset();
      setNotification({
        type: "success",
        message: "Your message has been sent successfully!",
      });
    } catch (error) {
      setNotification({
        type: "error",
        message: `Sorry, your message was not sent. Please email me at ${EMAIL} instead.`,
      });
    }
  }

  return (
    <section id="contact" className="mb-20 sm:mb-28 w-[min(100%,38rem)]">
      <Reveal>
        <h2 className="text-4xl my-7 font-semibold text-left md:text-5xl pt-20">
          Let&apos;s work together
        </h2>
        <p className="mb-4 font-medium">
          Tell me what you need below, or email me at{" "}
          <a className="break-words underline" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          .
        </p>
      </Reveal>

      <Reveal delay={0.15}>
        <Form {...form}>
          <form
            noValidate
            onSubmit={
              form.handleSubmit(onSubmit, () =>
                setNotification(null)
              ) as unknown as undefined
            }
          >
            <FormField
              name="firstName"
              control={form.control}
              render={({ field }) => (
                <FormItem className="py-2 md:w-1/2 md:inline-block md:pe-2 align-top">

                  <FormControl>
                    <Input style={{ minHeight: '60px', borderRadius:'15px'}} aria-label="First name" placeholder="First name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="lastName"
              control={form.control}
              render={({ field }) => (
                <FormItem className="py-2 md:w-1/2 md:inline-block md:pe-2 align-top">
                  <FormControl>
                    <Input style={{ minHeight: '60px', borderRadius:'15px' }} aria-label="Last name (optional)" placeholder="Last name (optional)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />


            <FormField
              name="email"
              control={form.control}
              render={({ field }) => (
                <FormItem  className="py-2">
                  <FormControl>
                    <Input style={{ minHeight: '60px', borderRadius:'15px' }} type="email" aria-label="Email" placeholder="Email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="message"
              control={form.control}
              render={({ field }) => (
                <FormItem className="py-2">
                  <FormControl>
                    <Textarea
                    style={{ minHeight: '60px', borderRadius:'15px' }} 
                      aria-label="Message"
                      placeholder="Hello, I would like to hire you for my project..."
                      {...field}
                      value={field.value ?? ""}
                      rows={6}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="text-center">
              {notification && (
                <p
                  className={cn(
                    notification.type === "success"
                      ? "text-green-500 dark:text-green-400"
                      : "text-destructive"
                  )}
                >
                  {notification.message}
                </p>
              )}
            </div>

            <Button
              disabled={form.formState.isSubmitting}
              className="group mt-2 md:mt-5 dark:hover:text-foreground"
            >
              Send message
              {form.formState.isSubmitting ? (
                <div className=" ms-2 h-4 w-4 animate-spin rounded-full border-b-2 border-primary-foreground group-hover:border-primary"></div>
              ) : (
                <Icons.plane className="inline-block ms-2 w-4" />
              )}
            </Button>
          </form>
        </Form>
      </Reveal>
    </section>
  );
}
