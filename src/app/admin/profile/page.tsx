import { AdminNav } from "@/components/admin-nav";
import { ActionForm } from "@/components/action-form";
import { Input, Textarea } from "@/components/ui/input";
import { adminApi } from "@/lib/api";
import type { Profile } from "@/lib/types";
import { saveProfile } from "../actions";

export default async function AdminProfile() {
  await adminApi("auth/me");
  const profile = await adminApi<Profile | null>("profile");

  return <><AdminNav /><main id="main-content" className="shell admin-page">
    <div className="admin-heading"><div><h1>Public profile</h1><p>Update your hero, biography and résumé link.</p></div></div>
    <div className="admin-card profile-card">
      <ActionForm action={saveProfile} submit="Save profile">
        <div className="form-pair">
          <label>Name<Input name="name" defaultValue={profile?.name ?? "Rezwanul Haque"} required maxLength={120} /></label>
          <label>Role<Input name="title" defaultValue={profile?.title} required maxLength={160} /></label>
        </div>
        <label>Bio<Textarea name="bio" defaultValue={profile?.bio} required maxLength={4000} /></label>
        <div className="form-pair">
          <label>Contact email<Input type="email" name="email" defaultValue={profile?.email} required /></label>
          <label>Phone <small>Required by backend</small><Input type="tel" name="phone" defaultValue={profile?.phone} required maxLength={40} /></label>
        </div>
        <div className="form-pair">
          <label>Location<Input name="location" defaultValue={profile?.location} required maxLength={160} /></label>

        </div>
        <div className="form-pair">
          <label>GitHub URL<Input type="url" name="github" defaultValue={profile?.github} /></label>
          <label>LinkedIn URL<Input type="url" name="linkedin" defaultValue={profile?.linkedin} /></label>
        </div>
        <label>Website URL<Input type="url" name="website" defaultValue={profile?.website} /></label>
        <div className="form-pair">
          <label>Photo URL or path<Input name="avatar" defaultValue={profile?.avatar || "/portrait.webp"} /></label>
          <label>Résumé URL or path<Input name="resumeUrl" defaultValue={profile?.resumeUrl} placeholder="/resume.pdf" /></label>
        </div>
      </ActionForm>
    </div>
  </main></>;
}
