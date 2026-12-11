"use client";

import { useState } from "react";
import { Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/**
 * Password dialog for SUPER_ADMIN:
 * - When `targetUser` is provided, resets that user's password via PATCH /auth/users/:userId/reset-password.
 * - When `targetUser` is null, changes the signed-in Super Admin's own password via PATCH /auth/profile/password.
 */
export function ChangePasswordDialog({
  open,
  onOpenChange,
  targetUser = null,
  onResetUserPassword,
  onChangeOwnPassword,
  isSubmitting,
}) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [formError, setFormError] = useState("");

  const isResetMode = Boolean(targetUser);
  const targetName = targetUser
    ? [targetUser.name, targetUser.lastName].filter(Boolean).join(" ") ||
      targetUser.email
    : "";

  const resetForm = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowPasswords(false);
    setFormError("");
  };

  const handleOpenChange = (nextOpen) => {
    if (!nextOpen) resetForm();
    onOpenChange(nextOpen);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!isResetMode && !currentPassword) {
      setFormError("Current password is required.");
      return;
    }

    if (!newPassword || newPassword.length < 6) {
      setFormError("New password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    try {
      if (isResetMode) {
        await onResetUserPassword?.({
          userId: targetUser.userId,
          newPassword,
        });
      } else {
        await onChangeOwnPassword?.({
          currentPassword,
          newPassword,
        });
      }
      resetForm();
      onOpenChange(false);
    } catch (err) {
      setFormError(err?.message || "Unable to update password.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[#07131F]">
            <KeyRound className="h-5 w-5 text-[#07131F]" />
            {isResetMode ? "Reset User Password" : "Change My Password"}
          </DialogTitle>
          <DialogDescription>
            {isResetMode
              ? `Set a new password for ${targetName} (${targetUser.email}).`
              : "Update your Super Admin account password."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {formError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {formError}
            </div>
          )}

          {!isResetMode && (
            <div className="space-y-1.5">
              <Label htmlFor="pwd-current">Current Password</Label>
              <Input
                id="pwd-current"
                type={showPasswords ? "text" : "password"}
                placeholder="Enter current password"
                disabled={isSubmitting}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="pwd-new">New Password</Label>
            <div className="relative">
              <Input
                id="pwd-new"
                type={showPasswords ? "text" : "password"}
                placeholder="Minimum 6 characters"
                disabled={isSubmitting}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPasswords((v) => !v)}
                aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                {showPasswords ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="pwd-confirm">Confirm New Password</Label>
            <Input
              id="pwd-confirm"
              type={showPasswords ? "text" : "password"}
              placeholder="Re-enter new password"
              disabled={isSubmitting}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#07131F] font-semibold text-white hover:bg-[#0d2136]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : isResetMode ? (
                "Reset Password"
              ) : (
                "Update Password"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
