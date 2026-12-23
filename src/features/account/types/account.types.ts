export interface AccountProfile {
  _id: string;
  organizationAccountId: string;
  fullName: string;
  designation: string;
  dateOfBirth?: string | null;
  photoFileId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateAccountProfileInput {
  fullName?: string;
  designation?: string;
  dateOfBirth?: string | null;
}
