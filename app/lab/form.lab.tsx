"use client";

import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition, useMemo } from "react";
import { useForm, FormProvider, useWatch, Control } from "react-hook-form";
import { Mail, Lock, User, Eye, EyeOff, Phone, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/ui/form/fields/TextFormField";
import { FormSelect } from "@/components/ui/form/fields/SelectFormField";
import { FormFileUpload } from "@/components/ui/form/fields/FileFormField";
import { FormRadioGroup } from "@/components/ui/form/fields/RadioFormField";
import { FormCombobox } from "@/components/ui/form/fields/ComboboxFormField";
import { FormTextarea } from "@/components/ui/form/fields/TextareaFormField";
import { FormCheckbox } from "@/components/ui/form/fields/CheckboxFormField";
import { FormMultiSelect } from "@/components/ui/form/fields/MultiSelectFormField";
import { FormInfiniteCombobox } from "@/components/ui/form/fields/InfiniteComboboxFormField";
import { FormInfiniteMultiSelect } from "@/components/ui/form/fields/InfiniteMultiSelectFormField";

// --- Constants & Helpers ---
const FILE_CONFIG = {
  maxSizeLabel: "5MB",
  maxSize: 5 * 1024 * 1024,
  types: {
    ".csv": "text/csv",
    ".pdf": "application/pdf",
    ".xls": "application/vnd.ms-excel",
    ".xlsx":
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  },
} as const;

const ACCEPTED_EXTENSIONS = Object.keys(FILE_CONFIG.types);
const ACCEPTED_MIME_TYPES = Object.values(FILE_CONFIG.types);
const phoneRegex = /^(96[01]|97[01]|97[4-6]|98[0-2]|98[4-6]|988)\d{7}$/;

const getFilesArray = (val: unknown): File[] => {
  if (val instanceof FileList) {
    return Array.from(val);
  }
  if (val instanceof File) {
    return [val];
  }
  return [];
};

// --- Schema ---
const PlaygroundSchema = z.object({
  gender: z.enum(["male", "female", "other"]),
  role: z.enum(["admin", "manager", "dispatcher"]),
  email: z.string().email("Please enter a valid email"),
  phoneNumber: z.string().regex(phoneRegex, "Invalid phone number (10 digits)"),
  country: z.string().min(1, "Please select your country"),
  username: z.string().min(3, "Username must be 3+ chars"),
  password: z.string().min(8, "Password must be 8+ chars"),
  bio: z.string().min(10, "Bio must be at least 10 characters"),
  skills: z.array(z.string()).min(1, "Select at least one skill"),
  regions: z.array(z.string()).min(1, "Select at least one region"),
  countries: z.string().min(1, "Please select at least one country"),
  terms: z.boolean().refine((val) => val === true, "Must accept terms"),
  document: z
    .any()
    .refine((val) => getFilesArray(val).length > 0, "Document is required")
    .refine((val) => {
      const files = getFilesArray(val);
      return files.every((f) =>
        (ACCEPTED_MIME_TYPES as string[]).includes(f.type)
      );
    }, `Invalid format. Only ${ACCEPTED_EXTENSIONS.join(", ")} accepted`)
    .refine((val) => {
      const files = getFilesArray(val);
      return files.every((f) => f.size <= FILE_CONFIG.maxSize);
    }, `Each file must be under ${FILE_CONFIG.maxSizeLabel}`),
});

type PlaygroundValues = z.infer<typeof PlaygroundSchema>;

// --- Components ---

/**
 * Isolated Preview component to prevent re-rendering the whole form
 * and satisfy the React Compiler/ESLint rules.
 */
function FormPreview({ control }: { control: Control<PlaygroundValues> }) {
  const allValues = useWatch({ control });

  const previewData = useMemo(
    () => ({
      ...allValues,
      document: allValues.document ? "File(s) Selected" : "None",
    }),
    [allValues]
  );

  return (
    <div className="mt-10 p-4 border rounded-lg bg-muted/50 overflow-hidden">
      <h4 className="text-xs font-bold uppercase mb-2">Live Preview</h4>
      <pre className="text-xs">{JSON.stringify(previewData, null, 2)}</pre>
    </div>
  );
}

export default function FormLab() {
  const [showPass, setShowPass] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<PlaygroundValues>({
    resolver: zodResolver(PlaygroundSchema),
    defaultValues: {
      bio: "",
      email: "",
      skills: [],
      country: "",
      regions: [],
      terms: false,
      username: "",
      password: "",
      countries: "",
      gender: "male",
      phoneNumber: "",
      document: undefined,
    },
  });

  const onSubmit = (data: PlaygroundValues) => {
    startTransition(async () => {
      try {
        const formData = new FormData();
        const files = getFilesArray(data.document);

        Object.entries(data).forEach(([key, value]) => {
          if (key === "document") {
            files.forEach((file) => formData.append("files", file));
          } else {
            formData.append(key, String(value));
          }
        });

        // Simulate API Call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        console.log("Submitted:", data);
        form.reset();
      } catch (error) {
        console.error("Submission failed", error);
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto my-12 p-8 border rounded-2xl shadow-sm bg-background">
      <header className="mb-8 space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">
          System Registration
        </h1>
        <p className="text-muted-foreground text-sm">
          Fill in all required fields to proceed.
        </p>
      </header>

      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput<PlaygroundValues>
              required
              name="username"
              label="Username"
              icon={<User size={16} />}
            />
            <FormInput<PlaygroundValues>
              required
              name="phoneNumber"
              label="Phone Number"
              icon={<Phone size={16} />}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput<PlaygroundValues>
              required
              name="email"
              type="email"
              label="Email Address"
              icon={<Mail size={16} />}
            />
            <FormCombobox<PlaygroundValues>
              required
              name="country"
              label="Country"
              options={COUNTRY_OPTIONS}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormSelect<PlaygroundValues>
              required
              name="role"
              label="Access Role"
              options={ROLE_OPTIONS}
            />
            <FormMultiSelect<PlaygroundValues>
              required
              name="skills"
              label="Technical Skills"
              maxBadges={2}
              options={SKILL_OPTIONS}
            />
          </div>

          <FormInput<PlaygroundValues>
            required
            name="password"
            label="Password"
            icon={<Lock size={16} />}
            type={showPass ? "text" : "password"}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="p-1 hover:opacity-70"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
          />

          <FormTextarea<PlaygroundValues>
            required
            name="bio"
            label="Biography"
          />

          <FormRadioGroup<PlaygroundValues>
            name="gender"
            label="Gender Identity"
            required
            options={[
              { label: "Male", value: "male" },
              { label: "Female", value: "female" },
              { label: "Other", value: "other" },
            ]}
          />

          <FormFileUpload<PlaygroundValues>
            required
            name="document"
            accept={ACCEPTED_EXTENSIONS}
            label={`Upload ID/Documents (${ACCEPTED_EXTENSIONS.join(", ")})`}
          />

          <FormCheckbox<PlaygroundValues>
            required
            name="terms"
            label="I agree to the Terms of Service"
          />

          <FormInfiniteCombobox<PlaygroundValues>
            required
            name="countries"
            label="Target Country"
            fetchData={getCountriesAction}
            initialOptions={[
              { label: "Nepal", value: "np" },
              { label: "Canada", value: "ca" },
              { label: "United States", value: "us" },
            ]}
          />

          <FormInfiniteMultiSelect<PlaygroundValues>
            required
            name="regions"
            label="Available Regions"
            fetchData={getRegionsAction}
            initialOptions={[
              { label: "North America", value: "na" },
              { label: "South America", value: "sa" },
              { label: "Central America", value: "ca_reg" },
            ]}
          />

          <Button
            type="submit"
            className="w-full font-semibold"
            disabled={isPending || !form.formState.isDirty}
          >
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            {isPending ? "Processing..." : "Create System Account"}
          </Button>
        </form>
      </FormProvider>

      {/* Optimized Preview */}
      <FormPreview control={form.control} />
    </div>
  );
}

const SKILL_OPTIONS = [
  { label: "React", value: "react" },
  { label: "TypeScript", value: "ts" },
  { label: "Next.js", value: "nextjs" },
  { label: "Tailwind CSS", value: "tw" },
];

const ROLE_OPTIONS = [
  { label: "Manager", value: "manager" },
  { label: "Administrator", value: "admin" },
  { label: "Dispatcher", value: "dispatcher" },
];

const COUNTRY_OPTIONS = [
  { label: "Afghanistan", value: "af" },
  { label: "Albania", value: "al" },
  { label: "Algeria", value: "dz" },
  { label: "Andorra", value: "ad" },
  { label: "Angola", value: "ao" },
  { label: "Antigua and Barbuda", value: "ag" },
  { label: "Argentina", value: "ar" },
  { label: "Armenia", value: "am" },
  { label: "Australia", value: "au" },
  { label: "Austria", value: "at" },
  { label: "Azerbaijan", value: "az" },
  { label: "Bahamas", value: "bs" },
  { label: "Bahrain", value: "bh" },
  { label: "Bangladesh", value: "bd" },
  { label: "Barbados", value: "bb" },
  { label: "Belarus", value: "by" },
  { label: "Belgium", value: "be" },
  { label: "Belize", value: "bz" },
  { label: "Benin", value: "bj" },
  { label: "Bhutan", value: "bt" },
  { label: "Bolivia", value: "bo" },
  { label: "Bosnia and Herzegovina", value: "ba" },
  { label: "Botswana", value: "bw" },
  { label: "Brazil", value: "br" },
  { label: "Brunei", value: "bn" },
  { label: "Bulgaria", value: "bg" },
  { label: "Burkina Faso", value: "bf" },
  { label: "Burundi", value: "bi" },
  { label: "Cabo Verde", value: "cv" },
  { label: "Cambodia", value: "kh" },
  { label: "Cameroon", value: "cm" },
  { label: "Canada", value: "ca" },
  { label: "Central African Republic", value: "cf" },
  { label: "Chad", value: "td" },
  { label: "Chile", value: "cl" },
  { label: "China", value: "cn" },
  { label: "Colombia", value: "co" },
  { label: "Comoros", value: "km" },
  { label: "Congo", value: "cg" },
  { label: "Costa Rica", value: "cr" },
  { label: "Croatia", value: "hr" },
  { label: "Cuba", value: "cu" },
  { label: "Cyprus", value: "cy" },
  { label: "Czechia", value: "cz" },
  { label: "Denmark", value: "dk" },
  { label: "Djibouti", value: "dj" },
  { label: "Dominica", value: "dm" },
  { label: "Dominican Republic", value: "do" },
  { label: "Ecuador", value: "ec" },
  { label: "Egypt", value: "eg" },
  { label: "El Salvador", value: "sv" },
  { label: "Equatorial Guinea", value: "gq" },
  { label: "Eritrea", value: "er" },
  { label: "Estonia", value: "ee" },
  { label: "Eswatini", value: "sz" },
  { label: "Ethiopia", value: "et" },
  { label: "Fiji", value: "fj" },
  { label: "Finland", value: "fi" },
  { label: "France", value: "fr" },
  { label: "Gabon", value: "ga" },
  { label: "Gambia", value: "gm" },
  { label: "Georgia", value: "ge" },
  { label: "Germany", value: "de" },
  { label: "Ghana", value: "gh" },
  { label: "Greece", value: "gr" },
  { label: "Grenada", value: "gd" },
  { label: "Guatemala", value: "gt" },
  { label: "Guinea", value: "gn" },
  { label: "Guyana", value: "gy" },
  { label: "Haiti", value: "ht" },
  { label: "Honduras", value: "hn" },
  { label: "Hungary", value: "hu" },
  { label: "Iceland", value: "is" },
  { label: "India", value: "in" },
  { label: "Indonesia", value: "id" },
  { label: "Iran", value: "ir" },
  { label: "Iraq", value: "iq" },
  { label: "Ireland", value: "ie" },
  { label: "Israel", value: "il" },
  { label: "Italy", value: "it" },
  { label: "Jamaica", value: "jm" },
  { label: "Japan", value: "jp" },
  { label: "Jordan", value: "jo" },
  { label: "Kazakhstan", value: "kz" },
  { label: "Kenya", value: "ke" },
  { label: "Kiribati", value: "ki" },
  { label: "Korea, North", value: "kp" },
  { label: "Korea, South", value: "kr" },
  { label: "Kuwait", value: "kw" },
  { label: "Kyrgyzstan", value: "kg" },
  { label: "Laos", value: "la" },
  { label: "Latvia", value: "lv" },
  { label: "Lebanon", value: "lb" },
  { label: "Lesotho", value: "ls" },
  { label: "Liberia", value: "lr" },
  { label: "Libya", value: "ly" },
  { label: "Liechtenstein", value: "li" },
  { label: "Lithuania", value: "lt" },
  { label: "Luxembourg", value: "lu" },
  { label: "Madagascar", value: "mg" },
  { label: "Malawi", value: "mw" },
  { label: "Malaysia", value: "my" },
  { label: "Maldives", value: "mv" },
  { label: "Mali", value: "ml" },
  { label: "Malta", value: "mt" },
  { label: "Mauritania", value: "mr" },
  { label: "Mauritius", value: "mu" },
  { label: "Mexico", value: "mx" },
  { label: "Moldova", value: "md" },
  { label: "Monaco", value: "mc" },
  { label: "Mongolia", value: "mn" },
  { label: "Montenegro", value: "me" },
  { label: "Morocco", value: "ma" },
  { label: "Mozambique", value: "mz" },
  { label: "Myanmar", value: "mm" },
  { label: "Namibia", value: "na" },
  { label: "Nepal", value: "np" },
  { label: "Netherlands", value: "nl" },
  { label: "New Zealand", value: "nz" },
  { label: "Nicaragua", value: "ni" },
  { label: "Niger", value: "ne" },
  { label: "Nigeria", value: "ng" },
  { label: "Norway", value: "no" },
  { label: "Oman", value: "om" },
  { label: "Pakistan", value: "pk" },
  { label: "Palau", value: "pw" },
  { label: "Panama", value: "pa" },
  { label: "Papua New Guinea", value: "pg" },
  { label: "Paraguay", value: "py" },
  { label: "Peru", value: "pe" },
  { label: "Philippines", value: "ph" },
  { label: "Poland", value: "pl" },
  { label: "Portugal", value: "pt" },
  { label: "Qatar", value: "qa" },
  { label: "Romania", value: "ro" },
  { label: "Russia", value: "ru" },
  { label: "Rwanda", value: "rw" },
  { label: "Saudi Arabia", value: "sa" },
  { label: "Senegal", value: "sn" },
  { label: "Serbia", value: "rs" },
  { label: "Singapore", value: "sg" },
  { label: "Slovakia", value: "sk" },
  { label: "Slovenia", value: "si" },
  { label: "South Africa", value: "za" },
  { label: "Spain", value: "es" },
  { label: "Sri Lanka", value: "lk" },
  { label: "Sudan", value: "sd" },
  { label: "Sweden", value: "se" },
  { label: "Switzerland", value: "ch" },
  { label: "Syria", value: "sy" },
  { label: "Taiwan", value: "tw" },
  { label: "Tajikistan", value: "tj" },
  { label: "Tanzania", value: "tz" },
  { label: "Thailand", value: "th" },
  { label: "Togo", value: "tg" },
  { label: "Tonga", value: "to" },
  { label: "Trinidad and Tobago", value: "tt" },
  { label: "Tunisia", value: "tn" },
  { label: "Turkey", value: "tr" },
  { label: "Uganda", value: "ug" },
  { label: "Ukraine", value: "ua" },
  { label: "United Arab Emirates", value: "ae" },
  { label: "United Kingdom", value: "gb" },
  { label: "United States", value: "us" },
  { label: "Uruguay", value: "uy" },
  { label: "Uzbekistan", value: "uz" },
  { label: "Vanuatu", value: "vu" },
  { label: "Venezuela", value: "ve" },
  { label: "Vietnam", value: "vn" },
  { label: "Yemen", value: "ye" },
  { label: "Zambia", value: "zm" },
  { label: "Zimbabwe", value: "zw" },
];

export async function getCountriesAction(search: string, page: number) {
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filtered = COUNTRY_OPTIONS;

  if (search) {
    const s = search.toLowerCase();
    filtered = COUNTRY_OPTIONS.filter((c) => c.label.toLowerCase().includes(s));
  }

  const limit = 15;
  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);
  const nextPage = start + limit < filtered.length ? page + 1 : null;

  return { items, nextPage };
}

export const ALL_REGIONS = [
  { label: "Western Europe", value: "we" },
  { label: "Eastern Europe", value: "ee" },
  { label: "Nordic Countries", value: "nc" },
  { label: "Middle East", value: "me" },
  { label: "North Africa", value: "naf" },
  { label: "Sub-Saharan Africa", value: "ssa" },
  { label: "Central Asia", value: "cas" },
  { label: "South Asia", value: "sas" },
  { label: "Southeast Asia", value: "sea" },
  { label: "East Asia", value: "ea" },
  { label: "Oceania", value: "oc" },
  { label: "Antarctica", value: "ant" },
  { label: "Caribbean", value: "car" },
  { label: "Polynesia", value: "poly" },
  { label: "Micronesia", value: "micro" },
];

export async function getRegionsAction(search: string, page: number) {
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filtered = ALL_REGIONS;

  if (search) {
    const s = search.toLowerCase();
    filtered = ALL_REGIONS.filter((r) => r.label.toLowerCase().includes(s));
  }

  const limit = 10;
  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);
  const nextPage = start + limit < filtered.length ? page + 1 : null;

  return { items, nextPage };
}

// "use client";

// import * as z from "zod";
// import { useState, useTransition } from "react";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm, FormProvider } from "react-hook-form";
// import { Mail, Lock, User, Eye, EyeOff, Phone, Loader2 } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { FormInput } from "@/components/ui/form/fields/TextFormField";
// import { FormSelect } from "@/components/ui/form/fields/SelectFormField";
// import { FormFileUpload } from "@/components/ui/form/fields/FileFormField";
// import { FormRadioGroup } from "@/components/ui/form/fields/RadioFormField";
// import { FormCombobox } from "@/components/ui/form/fields/ComboboxFormField";
// import { FormTextarea } from "@/components/ui/form/fields/TextareaFormField";
// import { FormCheckbox } from "@/components/ui/form/fields/CheckboxFormField";
// import { FormMultiSelect } from "@/components/ui/form/fields/MultiSelectFormField";
// import { FormInfiniteCombobox } from "@/components/ui/form/fields/InfiniteComboboxFormField";
// import { FormInfiniteMultiSelect } from "@/components/ui/form/fields/InfiniteMultiSelectFormField";

// const FILE_CONFIG = {
//   maxSizeLabel: "5MB",
//   maxSize: 5 * 1024 * 1024,
//   types: {
//     ".csv": "text/csv",
//     ".pdf": "application/pdf",
//     ".xls": "application/vnd.ms-excel",
//     ".xlsx":
//       "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//   },
// } as const;

// const ACCEPTED_EXTENSIONS = Object.keys(FILE_CONFIG.types);
// const ACCEPTED_LABELS = ACCEPTED_EXTENSIONS.join(", ");
// const ACCEPTED_MIME_TYPES = Object.values(FILE_CONFIG.types);
// const phoneRegex = /^(96[01]|97[01]|97[4-6]|98[0-2]|98[4-6]|988)\d{7}$/;

// const PlaygroundSchema = z.object({
//   gender: z.enum(["male", "female", "other"]),
//   role: z.enum(["admin", "manager", "dispatcher"]),
//   email: z.string().email("Please enter a valid email"),
//   phoneNumber: z
//     .string()
//     .min(1, "Phone number is required")
//     .length(10, "Phone number must be exactly 10 digits")
//     .regex(phoneRegex, "Invalid phone number."),
//   country: z.string().min(1, "Please select your country"),
//   username: z.string().min(3, "Username must be 3+ chars"),
//   password: z.string().min(8, "Password must be 8+ chars"),
//   bio: z.string().min(10, "Bio must be at least 10 characters"),
//   skills: z.array(z.string()).min(1, "Select at least one skill"),
//   regions: z.array(z.string()).min(1, "Select at least one region"),
//   countries: z.string().min(1, "Please select at least one country"),
//   terms: z.boolean().refine((val) => val === true, "Must accept terms"),
//   document: z
//     .any()
//     .refine((val) => !!val, "Document is required")
//     .refine((val) => {
//       const files =
//         val instanceof FileList
//           ? Array.from(val)
//           : val instanceof File
//           ? [val]
//           : [];
//       if (files.length === 0) return false;
//       return files.every((f) =>
//         (ACCEPTED_MIME_TYPES as string[]).includes(f.type)
//       );
//     }, `Invalid format. Only ${ACCEPTED_LABELS} are accepted`)
//     .refine((val) => {
//       const files =
//         val instanceof FileList
//           ? Array.from(val)
//           : val instanceof File
//           ? [val]
//           : [];
//       return files.every((f) => f.size <= FILE_CONFIG.maxSize);
//     }, `Each file must be under ${FILE_CONFIG.maxSizeLabel}`),
// });

// type PlaygroundValues = z.infer<typeof PlaygroundSchema>;

// export default function FormLab() {
//   const [showPass, setShowPass] = useState(false);
//   const [isPending, startTransition] = useTransition();

//   const form = useForm<PlaygroundValues>({
//     resolver: zodResolver(PlaygroundSchema),
//     defaultValues: {
//       bio: "",
//       email: "",
//       skills: [],
//       country: "",
//       regions: [],
//       terms: false,
//       username: "",
//       password: "",
//       countries: "",
//       // role: "admin",
//       gender: "male",
//       phoneNumber: "",
//       document: undefined,
//     },
//   });

//   const onSubmit = (data: PlaygroundValues) => {
//     startTransition(async () => {
//       try {
//         const formData = new FormData();

//         const files: File[] =
//           data.document instanceof FileList
//             ? Array.from(data.document)
//             : data.document instanceof File
//             ? [data.document]
//             : [];

//         Object.entries(data).forEach(([key, value]) => {
//           if (key === "document") {
//             files.forEach((file) => formData.append("files", file));
//           } else {
//             formData.append(key, String(value));
//           }
//         });

//         console.log("Form data: ", data);
//         console.log("Form data processed. Files found: ", data.document.length);

//         await new Promise((resolve) => setTimeout(resolve, 5000));

//         form.reset();
//       } catch (error) {
//         console.error("Something went wrong. Please try again.", error);
//       }
//     });
//   };

//   return (
//     <div className="max-w-4xl mx-auto my-12 p-8 border rounded-2xl shadow-sm bg-background">
//       <div className="mb-8 space-y-1">
//         <h1 className="text-2xl font-bold tracking-tight">
//           System Registration
//         </h1>

//         <p className="text-muted-foreground text-sm">
//           Fill in all required fields to proceed.
//         </p>
//       </div>

//       <FormProvider {...form}>
//         <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
//           <div className="grid grid-cols-2 gap-4">
//             <FormInput<PlaygroundValues>
//               required
//               name="username"
//               label="Username"
//               icon={<User size={16} />}
//             />

//             <FormInput<PlaygroundValues>
//               required
//               name="phoneNumber"
//               label="Phone Number"
//               icon={<Phone size={16} />}
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <FormInput<PlaygroundValues>
//               required
//               name="email"
//               type="email"
//               label="Email Address"
//               icon={<Mail size={16} />}
//             />

//             <FormCombobox<PlaygroundValues>
//               required
//               name="country"
//               label="Country"
//               placeholder="Search country..."
//               options={[
//                 { label: "Nepal", value: "np" },
//                 { label: "Canada", value: "ca" },
//                 { label: "Germany", value: "de" },
//                 { label: "United States", value: "us" },
//                 { label: "United Kingdom", value: "uk" },
//               ]}
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <FormSelect<PlaygroundValues>
//               required
//               name="role"
//               label="Access Role"
//               options={[
//                 { label: "Manager", value: "manager" },
//                 { label: "Administrator", value: "admin" },
//                 { label: "Dispatcher", value: "dispatcher" },
//               ]}
//             />

//             <FormMultiSelect<PlaygroundValues>
//               required
//               name="skills"
//               label="Technical Skills"
//               placeholder="Select your tech stack..."
//               maxBadges={2}
//               options={[
//                 { label: "React", value: "react" },
//                 { label: "TypeScript", value: "ts" },
//                 { label: "Prisma", value: "prisma" },
//                 { label: "Next.js", value: "nextjs" },
//                 { label: "Tailwind CSS", value: "tw" },
//               ]}
//             />
//           </div>

//           <FormInput<PlaygroundValues>
//             required
//             name="password"
//             label="Password"
//             icon={<Lock size={16} />}
//             type={showPass ? "text" : "password"}
//             rightElement={
//               <button
//                 type="button"
//                 className="p-1"
//                 onClick={() => setShowPass(!showPass)}
//               >
//                 {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
//               </button>
//             }
//           />

//           <FormTextarea<PlaygroundValues>
//             required
//             name="bio"
//             label="Biography"
//           />

//           <FormRadioGroup<PlaygroundValues>
//             name="gender"
//             label="Gender Identity"
//             required
//             options={[
//               { label: "Male", value: "male" },
//               { label: "Other", value: "other" },
//               { label: "Female", value: "female" },
//             ]}
//           />

//           <FormFileUpload<PlaygroundValues>
//             required
//             name="document"
//             // multiple={true}
//             accept={ACCEPTED_EXTENSIONS}
//             label={`Upload ID/Documents (${ACCEPTED_LABELS})`}
//           />

//           <FormCheckbox<PlaygroundValues>
//             required
//             name="terms"
//             label="I agree to the Terms of Service"
//           />

//           <FormInfiniteCombobox<PlaygroundValues>
//             required
//             name="countries"
//             variant="checkbox"
//             label="Target Country"
//             fetchData={getCountriesAction}
//             placeholder="Search countries..."
//             initialOptions={[
//               { label: "Nepal", value: "np" },
//               { label: "Canada", value: "ca" },
//               { label: "United States", value: "us" },
//             ]}
//           />

//           <FormInfiniteMultiSelect<PlaygroundValues>
//             required
//             name="regions"
//             maxDisplayed={5}
//             variant="checkbox"
//             label="Available Regions"
//             fetchData={getRegionsAction}
//             placeholder="Search regions..."
//             initialOptions={[
//               { label: "North America", value: "na" },
//               { label: "South America", value: "sa" },
//               { label: "Central America", value: "ca_reg" },
//             ]}
//           />

//           <Button
//             type="submit"
//             className="w-full font-semibold shadow-lg"
//             disabled={isPending || !form.formState.isDirty}
//           >
//             {isPending ? (
//               <>
//                 <Loader2 className="mr-2 h-5 w-5 animate-spin" />
//                 Processing Registration...
//               </>
//             ) : (
//               "Create System Account"
//             )}{" "}
//           </Button>
//         </form>
//       </FormProvider>

//       <div className="mt-10 p-4 border rounded-lg bg-muted/50 overflow-hidden">
//         <h4 className="text-xs font-bold uppercase mb-2">
//           Live Preview (Non-Binary Data)
//         </h4>

//         <pre className="text-xs">
//           {JSON.stringify(
//             {
//               ...form.watch(),
//               document: form.watch("document") ? "File(s) Selected" : "None",
//             },
//             null,
//             2
//           )}
//         </pre>
//       </div>
//     </div>
//   );
// }

// const ALL_COUNTRIES = [
//   { label: "Afghanistan", value: "af" },
//   { label: "Albania", value: "al" },
//   { label: "Algeria", value: "dz" },
//   { label: "Andorra", value: "ad" },
//   { label: "Angola", value: "ao" },
//   { label: "Antigua and Barbuda", value: "ag" },
//   { label: "Argentina", value: "ar" },
//   { label: "Armenia", value: "am" },
//   { label: "Australia", value: "au" },
//   { label: "Austria", value: "at" },
//   { label: "Azerbaijan", value: "az" },
//   { label: "Bahamas", value: "bs" },
//   { label: "Bahrain", value: "bh" },
//   { label: "Bangladesh", value: "bd" },
//   { label: "Barbados", value: "bb" },
//   { label: "Belarus", value: "by" },
//   { label: "Belgium", value: "be" },
//   { label: "Belize", value: "bz" },
//   { label: "Benin", value: "bj" },
//   { label: "Bhutan", value: "bt" },
//   { label: "Bolivia", value: "bo" },
//   { label: "Bosnia and Herzegovina", value: "ba" },
//   { label: "Botswana", value: "bw" },
//   { label: "Brazil", value: "br" },
//   { label: "Brunei", value: "bn" },
//   { label: "Bulgaria", value: "bg" },
//   { label: "Burkina Faso", value: "bf" },
//   { label: "Burundi", value: "bi" },
//   { label: "Cabo Verde", value: "cv" },
//   { label: "Cambodia", value: "kh" },
//   { label: "Cameroon", value: "cm" },
//   { label: "Canada", value: "ca" },
//   { label: "Central African Republic", value: "cf" },
//   { label: "Chad", value: "td" },
//   { label: "Chile", value: "cl" },
//   { label: "China", value: "cn" },
//   { label: "Colombia", value: "co" },
//   { label: "Comoros", value: "km" },
//   { label: "Congo", value: "cg" },
//   { label: "Costa Rica", value: "cr" },
//   { label: "Croatia", value: "hr" },
//   { label: "Cuba", value: "cu" },
//   { label: "Cyprus", value: "cy" },
//   { label: "Czechia", value: "cz" },
//   { label: "Denmark", value: "dk" },
//   { label: "Djibouti", value: "dj" },
//   { label: "Dominica", value: "dm" },
//   { label: "Dominican Republic", value: "do" },
//   { label: "Ecuador", value: "ec" },
//   { label: "Egypt", value: "eg" },
//   { label: "El Salvador", value: "sv" },
//   { label: "Equatorial Guinea", value: "gq" },
//   { label: "Eritrea", value: "er" },
//   { label: "Estonia", value: "ee" },
//   { label: "Eswatini", value: "sz" },
//   { label: "Ethiopia", value: "et" },
//   { label: "Fiji", value: "fj" },
//   { label: "Finland", value: "fi" },
//   { label: "France", value: "fr" },
//   { label: "Gabon", value: "ga" },
//   { label: "Gambia", value: "gm" },
//   { label: "Georgia", value: "ge" },
//   { label: "Germany", value: "de" },
//   { label: "Ghana", value: "gh" },
//   { label: "Greece", value: "gr" },
//   { label: "Grenada", value: "gd" },
//   { label: "Guatemala", value: "gt" },
//   { label: "Guinea", value: "gn" },
//   { label: "Guyana", value: "gy" },
//   { label: "Haiti", value: "ht" },
//   { label: "Honduras", value: "hn" },
//   { label: "Hungary", value: "hu" },
//   { label: "Iceland", value: "is" },
//   { label: "India", value: "in" },
//   { label: "Indonesia", value: "id" },
//   { label: "Iran", value: "ir" },
//   { label: "Iraq", value: "iq" },
//   { label: "Ireland", value: "ie" },
//   { label: "Israel", value: "il" },
//   { label: "Italy", value: "it" },
//   { label: "Jamaica", value: "jm" },
//   { label: "Japan", value: "jp" },
//   { label: "Jordan", value: "jo" },
//   { label: "Kazakhstan", value: "kz" },
//   { label: "Kenya", value: "ke" },
//   { label: "Kiribati", value: "ki" },
//   { label: "Korea, North", value: "kp" },
//   { label: "Korea, South", value: "kr" },
//   { label: "Kuwait", value: "kw" },
//   { label: "Kyrgyzstan", value: "kg" },
//   { label: "Laos", value: "la" },
//   { label: "Latvia", value: "lv" },
//   { label: "Lebanon", value: "lb" },
//   { label: "Lesotho", value: "ls" },
//   { label: "Liberia", value: "lr" },
//   { label: "Libya", value: "ly" },
//   { label: "Liechtenstein", value: "li" },
//   { label: "Lithuania", value: "lt" },
//   { label: "Luxembourg", value: "lu" },
//   { label: "Madagascar", value: "mg" },
//   { label: "Malawi", value: "mw" },
//   { label: "Malaysia", value: "my" },
//   { label: "Maldives", value: "mv" },
//   { label: "Mali", value: "ml" },
//   { label: "Malta", value: "mt" },
//   { label: "Mauritania", value: "mr" },
//   { label: "Mauritius", value: "mu" },
//   { label: "Mexico", value: "mx" },
//   { label: "Moldova", value: "md" },
//   { label: "Monaco", value: "mc" },
//   { label: "Mongolia", value: "mn" },
//   { label: "Montenegro", value: "me" },
//   { label: "Morocco", value: "ma" },
//   { label: "Mozambique", value: "mz" },
//   { label: "Myanmar", value: "mm" },
//   { label: "Namibia", value: "na" },
//   { label: "Nepal", value: "np" },
//   { label: "Netherlands", value: "nl" },
//   { label: "New Zealand", value: "nz" },
//   { label: "Nicaragua", value: "ni" },
//   { label: "Niger", value: "ne" },
//   { label: "Nigeria", value: "ng" },
//   { label: "Norway", value: "no" },
//   { label: "Oman", value: "om" },
//   { label: "Pakistan", value: "pk" },
//   { label: "Palau", value: "pw" },
//   { label: "Panama", value: "pa" },
//   { label: "Papua New Guinea", value: "pg" },
//   { label: "Paraguay", value: "py" },
//   { label: "Peru", value: "pe" },
//   { label: "Philippines", value: "ph" },
//   { label: "Poland", value: "pl" },
//   { label: "Portugal", value: "pt" },
//   { label: "Qatar", value: "qa" },
//   { label: "Romania", value: "ro" },
//   { label: "Russia", value: "ru" },
//   { label: "Rwanda", value: "rw" },
//   { label: "Saudi Arabia", value: "sa" },
//   { label: "Senegal", value: "sn" },
//   { label: "Serbia", value: "rs" },
//   { label: "Singapore", value: "sg" },
//   { label: "Slovakia", value: "sk" },
//   { label: "Slovenia", value: "si" },
//   { label: "South Africa", value: "za" },
//   { label: "Spain", value: "es" },
//   { label: "Sri Lanka", value: "lk" },
//   { label: "Sudan", value: "sd" },
//   { label: "Sweden", value: "se" },
//   { label: "Switzerland", value: "ch" },
//   { label: "Syria", value: "sy" },
//   { label: "Taiwan", value: "tw" },
//   { label: "Tajikistan", value: "tj" },
//   { label: "Tanzania", value: "tz" },
//   { label: "Thailand", value: "th" },
//   { label: "Togo", value: "tg" },
//   { label: "Tonga", value: "to" },
//   { label: "Trinidad and Tobago", value: "tt" },
//   { label: "Tunisia", value: "tn" },
//   { label: "Turkey", value: "tr" },
//   { label: "Uganda", value: "ug" },
//   { label: "Ukraine", value: "ua" },
//   { label: "United Arab Emirates", value: "ae" },
//   { label: "United Kingdom", value: "gb" },
//   { label: "United States", value: "us" },
//   { label: "Uruguay", value: "uy" },
//   { label: "Uzbekistan", value: "uz" },
//   { label: "Vanuatu", value: "vu" },
//   { label: "Venezuela", value: "ve" },
//   { label: "Vietnam", value: "vn" },
//   { label: "Yemen", value: "ye" },
//   { label: "Zambia", value: "zm" },
//   { label: "Zimbabwe", value: "zw" },
// ];

// export async function getCountriesAction(search: string, page: number) {
//   await new Promise((resolve) => setTimeout(resolve, 300));

//   let filtered = ALL_COUNTRIES;

//   if (search) {
//     const s = search.toLowerCase();
//     filtered = ALL_COUNTRIES.filter((c) => c.label.toLowerCase().includes(s));
//   }

//   const limit = 15;
//   const start = (page - 1) * limit;
//   const items = filtered.slice(start, start + limit);
//   const nextPage = start + limit < filtered.length ? page + 1 : null;

//   return { items, nextPage };
// }

// export const ALL_REGIONS = [
//   { label: "Western Europe", value: "we" },
//   { label: "Eastern Europe", value: "ee" },
//   { label: "Nordic Countries", value: "nc" },
//   { label: "Middle East", value: "me" },
//   { label: "North Africa", value: "naf" },
//   { label: "Sub-Saharan Africa", value: "ssa" },
//   { label: "Central Asia", value: "cas" },
//   { label: "South Asia", value: "sas" },
//   { label: "Southeast Asia", value: "sea" },
//   { label: "East Asia", value: "ea" },
//   { label: "Oceania", value: "oc" },
//   { label: "Antarctica", value: "ant" },
//   { label: "Caribbean", value: "car" },
//   { label: "Polynesia", value: "poly" },
//   { label: "Micronesia", value: "micro" },
// ];

// export async function getRegionsAction(search: string, page: number) {
//   await new Promise((resolve) => setTimeout(resolve, 300));

//   let filtered = ALL_REGIONS;

//   if (search) {
//     const s = search.toLowerCase();
//     filtered = ALL_REGIONS.filter((r) => r.label.toLowerCase().includes(s));
//   }

//   const limit = 10;
//   const start = (page - 1) * limit;
//   const items = filtered.slice(start, start + limit);
//   const nextPage = start + limit < filtered.length ? page + 1 : null;

//   return { items, nextPage };
// }
