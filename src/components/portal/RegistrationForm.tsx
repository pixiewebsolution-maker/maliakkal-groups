"use client";

import { useActionState, useState, startTransition, type FormEvent, type ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { saveRegistration } from "@/lib/actions/portal";
import { ChoiceGroup, FormMessage, SelectField, TextArea, TextField } from "@/components/forms";
import { REPLY_DAYS, applicantTypes, contactChannels, productCategories, qualifications } from "@/lib/portal";
import type { FormValues } from "@/lib/profile-values";

function Section({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 rounded-[1.5rem] border border-line bg-paper-2 p-6 md:p-8">
      <h2 id={`${id}-h`} className="display text-3xl text-forest">
        {title}
      </h2>
      {intro ? <p className="mt-1 max-w-[62ch] text-stone">{intro}</p> : null}
      <div className="mt-6 grid gap-5 md:grid-cols-2">{children}</div>
    </section>
  );
}

const full = "md:col-span-2";

export function RegistrationForm({ initial }: { initial: FormValues }) {
  const [state, action, pending] = useActionState(saveRegistration, undefined);
  const values = (state?.values as FormValues | undefined) ?? initial;
  const e = state?.errors ?? {};
  const [type, setType] = useState(String(values.applicantType ?? ""));
  const [experience, setExperience] = useState(String(values.experience ?? ""));
  const s = (k: string) => {
    const v = values[k];
    return typeof v === "string" ? v : undefined;
  };
  const a = (k: string) => {
    const v = values[k];
    return Array.isArray(v) ? v : [];
  };

  // After hydration, onSubmit sends the data without React resetting the form, so typed answers stay
  // if the save fails. Before hydration, the form `action` still posts to the server.
  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const submitter = (ev.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const data = new FormData(ev.currentTarget, submitter);
    startTransition(() => action(data));
  }

  const organisationLabel = type === "fpo" ? "Farmer Producer Organisation (FPO) name" : type === "individual" ? "Business or trade name" : "Organisation name";

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="space-y-6">
      <FormMessage state={state} />

      <Section id="organisation" title="Organisation and team" intro="Tell us who is applying. FPO (Farmer Producer Organisations), companies, firms, societies and individuals can all register.">
        <SelectField
          name="applicantType"
          label="Type of applicant"
          options={Object.entries(applicantTypes)}
          defaultValue={s("applicantType")}
          onChange={(ev) => setType(ev.currentTarget.value)}
          error={e.applicantType}
          className={full}
        />
        {type === "other" ? <TextField name="applicantTypeOther" label="Describe your organisation type" defaultValue={s("applicantTypeOther")} error={e.applicantTypeOther} className={full} /> : null}
        <TextField name="organisationName" label={organisationLabel} optional={type === "individual"} defaultValue={s("organisationName")} error={e.organisationName} autoComplete="organization" />
        <TextField name="teamName" label="Team name" hint="The team that will handle tenders." defaultValue={s("teamName")} error={e.teamName} />
        <TextField name="teamSize" label="People in the team" type="number" min={1} inputMode="numeric" optional defaultValue={s("teamSize")} error={e.teamSize} />
        <TextField name="yearEstablished" label="Year established" type="number" min={1900} inputMode="numeric" optional defaultValue={s("yearEstablished")} error={e.yearEstablished} />
        <TextField
          name="registrationNumber"
          label={type === "fpo" ? "Farmer Producer Organisation (FPO) registration number" : "Registration or CIN number"}
          optional={!["fpo", "company", "llp", "cooperative"].includes(type)}
          defaultValue={s("registrationNumber")}
          error={e.registrationNumber}
        />
        {type === "fpo" ? (
          <TextField name="fpoMemberCount" label="Farmer members" type="number" min={1} inputMode="numeric" defaultValue={s("fpoMemberCount")} error={e.fpoMemberCount} />
        ) : null}
        <TextField name="gstNumber" label="GSTIN" hint="15 characters. Upload the GST certificate below." defaultValue={s("gstNumber")} error={e.gstNumber} inputClassName="uppercase" maxLength={15} />
        <TextField name="panNumber" label="PAN" optional defaultValue={s("panNumber")} error={e.panNumber} inputClassName="uppercase" maxLength={10} />
      </Section>

      <Section id="contact" title="Contact" intro={`Once you submit, we reply within ${REPLY_DAYS} days by telephone, WhatsApp, email or post.`}>
        <TextField name="contactPerson" label="Contact person" defaultValue={s("contactPerson")} error={e.contactPerson} autoComplete="name" />
        <TextField name="designation" label="Designation" optional defaultValue={s("designation")} error={e.designation} />
        <TextField name="phone" label="Phone" type="tel" defaultValue={s("phone")} error={e.phone} autoComplete="tel" />
        <TextField name="whatsapp" label="WhatsApp number" type="tel" optional hint="If different from your phone." defaultValue={s("whatsapp")} error={e.whatsapp} />
        <TextField name="alternatePhone" label="Alternate phone" type="tel" optional defaultValue={s("alternatePhone")} error={e.alternatePhone} />
        <div className="hidden md:block" />
        <TextField name="addressLine1" label="Postal address" defaultValue={s("addressLine1")} error={e.addressLine1} autoComplete="address-line1" className={full} />
        <TextField name="addressLine2" label="Address line 2" optional defaultValue={s("addressLine2")} error={e.addressLine2} autoComplete="address-line2" className={full} />
        <TextField name="state" label="State" defaultValue={s("state")} error={e.state} autoComplete="address-level1" />
        <TextField name="district" label="District" defaultValue={s("district")} error={e.district} />
        <TextField
          name="panchayat"
          label="Panchayat"
          hint="In a town, write your municipality or corporation."
          defaultValue={s("panchayat")}
          error={e.panchayat}
        />
        <TextField name="city" label="Town or city" defaultValue={s("city")} error={e.city} autoComplete="address-level2" />
        <TextField name="pincode" label="PIN code" inputMode="numeric" maxLength={6} defaultValue={s("pincode")} error={e.pincode} autoComplete="postal-code" />
        <ChoiceGroup
          name="preferredContact"
          type="checkbox"
          label="How should we contact you?"
          hint="Choose all that suit you."
          options={Object.entries(contactChannels)}
          defaultValue={a("preferredContact")}
          error={e.preferredContact}
          className={full}
        />
      </Section>

      <Section id="biodata" title="Qualification and biodata" intro="About the person who will lead your tenders.">
        <SelectField name="qualification" label="Highest qualification" options={qualifications.map((q) => [q, q])} defaultValue={s("qualification")} error={e.qualification} />
        <TextField name="dateOfBirth" label="Date of birth" type="date" optional defaultValue={s("dateOfBirth")} error={e.dateOfBirth} />
        <TextField name="qualificationDetails" label="Course, institution and year" optional defaultValue={s("qualificationDetails")} error={e.qualificationDetails} className={full} />
        <TextArea
          name="biodata"
          label="Short biodata"
          hint="Your background, work so far and why you want to supply to us. Upload a full biodata or CV below as well."
          rows={6}
          defaultValue={s("biodata")}
          error={e.biodata}
          className={full}
        />
      </Section>

      <Section id="experience" title="Tender experience">
        <ChoiceGroup
          name="experience"
          label="Have you applied for tenders before?"
          options={[
            ["fresher", "Fresher: this is my first tender"],
            ["experienced", "Experienced"],
          ]}
          defaultValue={s("experience")}
          onChange={(v) => setExperience(v)}
          error={e.experience}
          className={full}
        />
        <TextField name="yearsExperience" label="Years in business" type="number" min={0} optional defaultValue={s("yearsExperience")} error={e.yearsExperience} />
        <TextField name="annualTurnover" label="Annual turnover" hint="For example ₹25 lakh." optional defaultValue={s("annualTurnover")} error={e.annualTurnover} />
        {experience === "experienced" ? (
          <>
            <TextField name="tendersParticipated" label="Tenders applied for" type="number" min={0} optional defaultValue={s("tendersParticipated")} error={e.tendersParticipated} />
            <TextField name="tendersWon" label="Tenders won" type="number" min={0} optional defaultValue={s("tendersWon")} error={e.tendersWon} />
            <TextArea
              name="experienceDetails"
              label="Tenders and supplies you have handled"
              hint="Buyer, product, quantity, value and year. Upload work orders or experience certificates below."
              rows={5}
              defaultValue={s("experienceDetails")}
              error={e.experienceDetails}
              className={full}
            />
          </>
        ) : null}
      </Section>

      <Section id="supply" title="What you supply and tender terms">
        <ChoiceGroup
          name="productCategories"
          type="checkbox"
          label="Products"
          hint="Farmer Producer Organisation (FPO) tenders are for our Food (Ready to Eat & Drink) products. Foods (Ready to Cook) tenders are for raw materials. Other tenders cover everything else."
          options={Object.entries(productCategories)}
          defaultValue={a("productCategories")}
          error={e.productCategories}
          className={full}
        />
        <TextArea name="productDetails" label="Products you can supply" optional rows={3} defaultValue={s("productDetails")} error={e.productDetails} className={full} />
        <ChoiceGroup
          name="canFurnishEmdBg"
          label="Can you furnish an EMD or a bank guarantee (BG) when a tender asks for one?"
          options={[
            ["yes", "Yes"],
            ["no", "No"],
          ]}
          defaultValue={s("canFurnishEmdBg")}
          error={e.canFurnishEmdBg}
          className={full}
        />
        <ChoiceGroup
          name="acceptsInlandLc"
          label="Do you accept product purchase orders paid by 100% inland letter of credit (LC)?"
          options={[
            ["yes", "Yes"],
            ["no", "No"],
          ]}
          defaultValue={s("acceptsInlandLc")}
          error={e.acceptsInlandLc}
          className={full}
        />
      </Section>

      <Section id="bank" title="Bank account" intro="Used to return your EMD. Optional now; we ask for it before any purchase order.">
        <TextField name="bankAccountName" label="Account holder name" optional defaultValue={s("bankAccountName")} error={e.bankAccountName} />
        <TextField name="bankName" label="Bank and branch" optional defaultValue={s("bankName")} error={e.bankName} />
        <TextField name="bankIfsc" label="IFSC" optional maxLength={11} defaultValue={s("bankIfsc")} error={e.bankIfsc} inputClassName="uppercase" />
      </Section>

      {[1, 2].map((n) => (
        <Section key={n} id={`referee-${n}`} title={`Referee ${n}`} intro={n === 1 ? "Two people who know your work, such as a past buyer, banker or community leader. Not family members." : undefined}>
          <TextField name={`ref${n}Name`} label="Name" defaultValue={s(`ref${n}Name`)} error={e[`ref${n}Name`]} />
          <TextField name={`ref${n}Phone`} label="Phone" type="tel" defaultValue={s(`ref${n}Phone`)} error={e[`ref${n}Phone`]} />
          <TextField name={`ref${n}Organisation`} label="Organisation" optional defaultValue={s(`ref${n}Organisation`)} error={e[`ref${n}Organisation`]} />
          <TextField name={`ref${n}Designation`} label="Designation" optional defaultValue={s(`ref${n}Designation`)} error={e[`ref${n}Designation`]} />
          <TextField name={`ref${n}Email`} label="Email" type="email" optional defaultValue={s(`ref${n}Email`)} error={e[`ref${n}Email`]} />
          <TextField name={`ref${n}Relationship`} label="How they know you" optional defaultValue={s(`ref${n}Relationship`)} error={e[`ref${n}Relationship`]} />
        </Section>
      ))}

      <section className="rounded-[1.5rem] border border-forest/20 bg-water p-6 md:p-8">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="declarationAccepted"
            defaultChecked={s("declarationAccepted") === "on"}
            aria-invalid={e.declarationAccepted ? true : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-forest"
          />
          <span className="text-forest">
            I declare that the information and documents I have given are true and complete. I understand that false
            information can cancel my registration and any tender awarded to me.
          </span>
        </label>
        {e.declarationAccepted ? <span className="mt-2 block text-sm text-saffron-2">{e.declarationAccepted}</span> : null}

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="submit"
            name="intent"
            value="submit"
            disabled={pending}
            className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-lg font-semibold text-paper hover:bg-leaf disabled:cursor-wait disabled:opacity-70"
          >
            {pending ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden /> : null}
            Submit for review
          </button>
          <button
            type="submit"
            name="intent"
            value="draft"
            disabled={pending}
            className="rounded-full border-2 border-forest px-7 py-3 text-lg font-semibold text-forest hover:bg-forest hover:text-paper disabled:cursor-wait disabled:opacity-70"
          >
            Save and finish later
          </button>
        </div>
        <p className="mt-3 text-sm text-stone">Upload the documents listed above before you submit.</p>
      </section>
      <FormMessage state={state} />
    </form>
  );
}
