"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bell, Shield, Palette, User } from "lucide-react"
import { PhotoUploadModal } from "@/components/photo-upload-modal"
import { PasswordChangeModal } from "@/components/password-change-modal"
import { DeleteAccountModal } from "@/components/delete-account-modal"
import { useTheme } from "@/components/theme-provider"
import { useTranslation } from "@/components/translation-provider"
import type { Language } from "@/utils/translations"

export default function Settings() {
  const [notifications, setNotifications] = useState(true)
  const { theme, setTheme } = useTheme()
  const { t, setLanguage } = useTranslation()

  // Add state for modals and user data
  const [showPhotoModal, setShowPhotoModal] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [profilePhoto, setProfilePhoto] = useState("")
  const [userProfile, setUserProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
  })
  const [preferences, setPreferences] = useState({
    language: "en" as Language,
    timezone: "utc-5",
    currency: "usd",
    darkMode: false,
  })

  const handlePhotoUpload = (photoUrl: string) => {
    setProfilePhoto(photoUrl)
    localStorage.setItem("profilePhoto", photoUrl)
    // Trigger storage event for header update
    window.dispatchEvent(new Event("storage"))
  }

  const handleRemovePhoto = () => {
    if (profilePhoto) {
      URL.revokeObjectURL(profilePhoto)
    }
    setProfilePhoto("")
    localStorage.removeItem("profilePhoto")
    // Trigger storage event for header update
    window.dispatchEvent(new Event("storage"))
  }

  const handleSaveProfile = () => {
    // Save profile changes (in real app, this would be an API call)
    localStorage.setItem("userProfile", JSON.stringify(userProfile))
    // Trigger storage event for header update
    window.dispatchEvent(new Event("storage"))
    alert(t("saveProfileChanges"))
  }

  const handleSavePreferences = () => {
    // Save preferences (in real app, this would be an API call)
    localStorage.setItem("userPreferences", JSON.stringify(preferences))

    // Apply language change
    setLanguage(preferences.language)

    // Apply dark mode
    if (preferences.darkMode) {
      setTheme("dark")
    } else {
      setTheme("light")
    }

    alert(t("savePreferences"))
  }

  // Load saved data on component mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile")
    const savedPreferences = localStorage.getItem("userPreferences")
    const savedPhoto = localStorage.getItem("profilePhoto")

    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile))
    }
    if (savedPreferences) {
      const prefs = JSON.parse(savedPreferences)
      setPreferences(prefs)
    }
    if (savedPhoto) {
      setProfilePhoto(savedPhoto)
    }
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{t("settings")}</h1>
        <p className="text-muted-foreground mt-2">{t("manageSettings")}</p>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="h-5 w-5" />
            <span>{t("profileSettings")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-4">
            <Avatar className="h-20 w-20">
              {profilePhoto ? (
                <img
                  src={profilePhoto || "/placeholder.svg"}
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <AvatarFallback className="bg-blue-500 text-white text-xl">
                  {userProfile.firstName[0]}
                  {userProfile.lastName[0]}
                </AvatarFallback>
              )}
            </Avatar>
            <div className="space-y-2">
              <Button variant="outline" size="sm" onClick={() => setShowPhotoModal(true)}>
                {t("changePhoto")}
              </Button>
              <Button variant="ghost" size="sm" className="text-red-600" onClick={handleRemovePhoto}>
                {t("removePhoto")}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">{t("firstName")}</Label>
              <Input
                id="firstName"
                value={userProfile.firstName}
                onChange={(e) => setUserProfile((prev) => ({ ...prev, firstName: e.target.value }))}
                className="mt-3"
              />
            </div>
            <div>
              <Label htmlFor="lastName">{t("lastName")}</Label>
              <Input
                id="lastName"
                value={userProfile.lastName}
                onChange={(e) => setUserProfile((prev) => ({ ...prev, lastName: e.target.value }))}
                className="mt-3"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="email">{t("emailAddress")}</Label>
            <Input
              id="email"
              type="email"
              value={userProfile.email}
              onChange={(e) => setUserProfile((prev) => ({ ...prev, email: e.target.value }))}
              className="mt-3"
            />
          </div>

          <div>
            <Label htmlFor="phone">{t("phoneNumber")}</Label>
            <Input
              id="phone"
              type="tel"
              value={userProfile.phone}
              onChange={(e) => setUserProfile((prev) => ({ ...prev, phone: e.target.value }))}
              className="mt-3"
            />
          </div>

          <Button onClick={handleSaveProfile}>{t("saveProfileChanges")}</Button>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5" />
            <span>{t("securitySettings")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">{t("password")}</h3>
              <p className="text-sm text-muted-foreground">{t("changeAccountPassword")}</p>
            </div>
            <Button variant="outline" onClick={() => setShowPasswordModal(true)}>
              {t("changePassword")}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>{t("notificationSettings")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{t("emailNotifications")}</Label>
              <p className="text-sm text-muted-foreground">{t("receiveNotificationsEmail")}</p>
            </div>
            <Switch checked={notifications} onCheckedChange={setNotifications} />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{t("transactionAlerts")}</Label>
              <p className="text-sm text-muted-foreground">{t("getNotifiedTransactions")}</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{t("marketUpdates")}</Label>
              <p className="text-sm text-muted-foreground">{t("receiveMarketNews")}</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{t("securityAlerts")}</Label>
              <p className="text-sm text-muted-foreground">{t("importantSecurityNotifications")}</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Palette className="h-5 w-5" />
            <span>{t("preferences")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="language">{t("language")}</Label>
            <Select
              value={preferences.language}
              onValueChange={(value) => setPreferences((prev) => ({ ...prev, language: value as Language }))}
            >
              <SelectTrigger className="mt-3">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">{t("english")}</SelectItem>
                <SelectItem value="es">{t("spanish")}</SelectItem>
                <SelectItem value="fr">{t("french")}</SelectItem>
                <SelectItem value="de">{t("german")}</SelectItem>
                <SelectItem value="ja">{t("japanese")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="timezone">{t("timezone")}</Label>
            <Select
              value={preferences.timezone}
              onValueChange={(value) => setPreferences((prev) => ({ ...prev, timezone: value }))}
            >
              <SelectTrigger className="mt-3">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="utc-8">{t("pacificTime")}</SelectItem>
                <SelectItem value="utc-7">{t("mountainTime")}</SelectItem>
                <SelectItem value="utc-6">{t("centralTime")}</SelectItem>
                <SelectItem value="utc-5">{t("easternTime")}</SelectItem>
                <SelectItem value="utc+0">{t("gmt")}</SelectItem>
                <SelectItem value="utc+1">{t("centralEuropeanTime")}</SelectItem>
                <SelectItem value="utc+9">{t("japanStandardTime")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="currency">{t("defaultCurrency")}</Label>
            <Select
              value={preferences.currency}
              onValueChange={(value) => setPreferences((prev) => ({ ...prev, currency: value }))}
            >
              <SelectTrigger className="mt-3">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="usd">{t("usdDollar")}</SelectItem>
                <SelectItem value="eur">{t("eurEuro")}</SelectItem>
                <SelectItem value="gbp">{t("gbpPound")}</SelectItem>
                <SelectItem value="jpy">{t("jpyYen")}</SelectItem>
                <SelectItem value="cad">{t("cadDollar")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{t("darkMode")}</Label>
              <p className="text-sm text-muted-foreground">{t("switchDarkTheme")}</p>
            </div>
            <Switch
              checked={preferences.darkMode}
              onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, darkMode: checked }))}
            />
          </div>

          <Button onClick={handleSavePreferences}>{t("savePreferences")}</Button>
        </CardContent>
      </Card>

      {/* Account Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-red-600">{t("dangerZone")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-red-200 dark:border-red-800 rounded-lg">
            <div>
              <h3 className="font-medium text-red-600">{t("deleteAccount")}</h3>
              <p className="text-sm text-muted-foreground">{t("permanentlyDelete")}</p>
            </div>
            <Button variant="destructive" onClick={() => setShowDeleteModal(true)}>
              {t("deleteAccount")}
            </Button>
          </div>
        </CardContent>
      </Card>

      <PhotoUploadModal
        isOpen={showPhotoModal}
        onClose={() => setShowPhotoModal(false)}
        onPhotoUpload={handlePhotoUpload}
      />

      <PasswordChangeModal isOpen={showPasswordModal} onClose={() => setShowPasswordModal(false)} />

      <DeleteAccountModal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} />
    </div>
  )
}
