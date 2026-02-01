import React from "react";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import Link from "next/link";
import { MessageCircleMore } from "lucide-react";
import { Button } from "../ui/button";

const ContactSection = () => {
  return (
    <div className="max-w-3xl mx-auto p-4 mt-10">
      <div className="border h-[600px] sm:h-[530px] rounded-md p-4 overflow-hidden">
        {/* what's app */}
          {/* <h1 className="text-2xl font-bold">Want to hire me as a freelancer? Let's discuss.</h1> */}
          <h1 className="text-2xl font-bold">Ready to Transform Your Digital Presence?</h1>
          <p className="text-neutral-700">Drop your message and let's discuss about your project.</p>
        <div className="flex items-center mb-6 mt-3">
          <Link
            href="https://wa.me/+8801837599622?text=Hey,%20I%20want%20to%20discuss%20about%20a%20project"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl text-sm"
          >
            <MessageCircleMore />
            Chat on WhatsApp
          </Link>
        </div>
          <hr className="my-6" />  
        {/* form */}
        <div>
          <form>
            <FieldSet>
              {/* <FieldLegend>Profile</FieldLegend>
              <FieldDescription>
                This appears on invoices and emails.
              </FieldDescription> */}
              <FieldGroup className={"gap-4"}>
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    id="name"
                    // autoComplete="off"
                    placeholder="Evil Rabbit"
                  />
                  {/* <FieldDescription>
                    This appears on invoices and emails.
                  </FieldDescription> */}
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    type="email"
                    id="email"
                    autoComplete="on"
                    placeholder="John@doe.com"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="message">Message</FieldLabel>
                  <Textarea
                    id="message"
                    placeholder="Drop your message here..."
                    rows={4}
                  />
                </Field>
              <Button >Send</Button>
              </FieldGroup>
            </FieldSet>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
