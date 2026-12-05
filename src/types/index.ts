export type Shelter = { id: string; name: string; city: string; description: string | null; photo_path: string | null; is_beneficiary: boolean };
export type Animal = { id: string; name: string; story: string | null; photo_path: string | null; city: string | null; shelters: { name: string } | null };
