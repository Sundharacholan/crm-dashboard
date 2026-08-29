"use client";

import { useState } from "react";

export default function Settings() {

    const [name, setName] = useState("Admin User");
    const [email, setEmail] = useState("admin@crm.com");
    const [phone, setPhone] = useState("+91 98765 43210");

    const [emailNotifications, setEmailNotifications] = useState(true);
    const [customerUpdates, setCustomerUpdates] = useState(true);
    const [followUpReminders, setFollowUpReminders] = useState(true);
    const [inactiveAlerts, setInactiveAlerts] = useState(false);

    const [theme, setTheme] = useState("Dark");

    const [defaultStatus, setDefaultStatus] = useState("Active");
    const [itemsPerPage, setItemsPerPage] = useState("5");
    const [confirmDelete, setConfirmDelete] = useState(true);
    const [autoUpdateContact, setAutoUpdateContact] = useState(true);

    const [twoFactor, setTwoFactor] = useState(false);

    const [showPasswordForm, setShowPasswordForm] = useState(false);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [saved, setSaved] = useState(false);
    function handleSave() {
        setSaved(true);
        setTimeout(() => {
            setSaved(false);
        }, 2500);
    }
    function handlePasswordChange() {
        if (!currentPassword || !newPassword || !confirmPassword) {
            alert("Please fill all password fields.");
            return;
        }
        if (newPassword !== confirmPassword) {
            alert("New passwords do not match.");
            return;
        }
        if (newPassword.length < 6) {
            alert("Password must contain at least 6 characters.");
            return;
        }
        alert("Password changed successfully.");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setShowPasswordForm(false);
    }
    function Toggle({
        enabled,
        onChange,
    }: {
        enabled: boolean;
        onChange: () => void;
    }) {
        return (
            <button
                type="button" onClick={onChange}
                className={`relative w-11 h-6 rounded-full transition ${enabled ? "bg-[#00FFFF]" : "bg-gray-700"}`}>
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition ${enabled ? "left-6" : "left-1"}`} />
            </button>
        );
    }
    return (
        <div className="w-full">
            <div className="mb-7">
                <h2 className="text-2xl font-bold">Settings</h2>
                <p className="text-gray-400 mt-1">Manage your CRM preferences and account settings</p>
            </div>
            {saved && (
                <div className="mb-5 px-4 py-3 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400">
                    ✓ Settings saved successfully.
                </div>
            )}

            <div className="space-y-6">
                {/* Profile */}
                <section className="bg-white/5 border border-gray-800 rounded-xl">
                    <div className="px-6 py-5 border-b border-gray-800">
                        <h3 className="text-lg font-semibold">Profile</h3>
                        <p className="text-sm text-gray-400 mt-1">Manage your personal information </p>
                    </div>
                    <div className="p-6">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 rounded-full bg-[#00FFFF]/10 border border-[#00FFFF]/30 flex items-center justify-center text-[#00FFFF] text-xl font-bold">
                                AU
                            </div>
                            <div>
                                <p className="font-semibold">{name}</p>
                                <p className="text-sm text-gray-400">CRM Administrator</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                                <input value={name} onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-black/20 border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-[#00FFFF]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Email</label>
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-black/20 border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-[#00FFFF]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Phone</label>
                                <input value={phone} onChange={(e) => setPhone(e.target.value)}
                                    className="w-full bg-black/20 border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-[#00FFFF]"
                                />
                            </div>
                        </div>
                    </div>
                </section>


                {/* Notification*/}
                <section className="bg-white/5 border border-gray-800 rounded-xl">
                    <div className="px-6 py-5 border-b border-gray-800">
                        <h3 className="text-lg font-semibold">Notifications</h3>
                        <p className="text-sm text-gray-400 mt-1">Control which notifications you receive</p>
                    </div>
                    <div className="divide-y divide-gray-800">
                        <div className="px-6 py-4 flex items-center justify-between">
                            <div>
                                <p className="font-medium">Email Notifications</p>
                                <p className="text-sm text-gray-400">Receive important CRM notifications by email</p>
                            </div>
                            <Toggle enabled={emailNotifications} onChange={() => setEmailNotifications(!emailNotifications)} />
                        </div>
                        <div className="px-6 py-4 flex items-center justify-between">
                            <div>
                                <p className="font-medium">Customer Updates </p>
                                <p className="text-sm text-gray-400"> Get notified when customer information changes </p>
                            </div>
                            <Toggle enabled={customerUpdates} onChange={() => setCustomerUpdates(!customerUpdates)} />
                        </div>
                        <div className="px-6 py-4 flex items-center justify-between">
                            <div>
                                <p className="font-medium">
                                    Follow-up Reminders
                                </p>
                                <p className="text-sm text-gray-400">
                                    Receive reminders for customer follow-ups
                                </p>
                            </div>
                            <Toggle enabled={followUpReminders} onChange={() => setFollowUpReminders(!followUpReminders)} />
                        </div>
                        <div className="px-6 py-4 flex items-center justify-between">
                            <div>
                                <p className="font-medium"> Inactive Customer Alerts</p>
                                <p className="text-sm text-gray-400">Get alerts when customers become inactive</p>
                            </div>
                            <Toggle enabled={inactiveAlerts} onChange={() => setInactiveAlerts(!inactiveAlerts)} />
                        </div>
                    </div>
                </section>


                {/* Appearance */}
                <section className="bg-white/5 border border-gray-800 rounded-xl">
                    <div className="px-6 py-5 border-b border-gray-800">
                        <h3 className="text-lg font-semibold">Appearance</h3>
                        <p className="text-sm text-gray-400 mt-1">Customize how your CRM looks</p>
                    </div>
                    <div className="p-6 space-y-5">
                        <div className="grid grid-cols-1 gap-5">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Theme</label>
                                <select value={theme} onChange={(e) => setTheme(e.target.value)}
                                    className="w-full bg-[#061633] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-[#00FFFF]">
                                    <option>
                                        Dark
                                    </option>
                                </select>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Customer Preferences  */}
                <section className="bg-white/5 border border-gray-800 rounded-xl">
                    <div className="px-6 py-5 border-b border-gray-800">
                        <h3 className="text-lg font-semibold">Customer Preferences</h3>
                        <p className="text-sm text-gray-400 mt-1">Configure customer management behavior</p>
                    </div>
                    <div className="p-6 space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Default Customer Status</label>
                                <select value={defaultStatus}
                                    onChange={(e) => setDefaultStatus(e.target.value)}
                                    className="w-full bg-[#061633] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-[#00FFFF]"
                                >
                                    <option>Active</option>
                                    <option>Inactive</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Customers Per Page </label>
                                <select value={itemsPerPage} onChange={(e) => setItemsPerPage(e.target.value)}
                                    className="w-full bg-[#061633] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-[#00FFFF]"
                                >
                                    <option value="5">5</option>
                                    <option value="10">10</option>
                                </select>
                            </div>
                        </div>
                        <div className="divide-y divide-gray-800 border-t border-gray-800">
                            <div className="py-4 flex items-center justify-between">
                                <div>
                                    <p className="font-medium">Confirm Before Delete</p>
                                    <p className="text-sm text-gray-400">Ask for confirmation before deleting a customer</p>
                                </div>
                                <Toggle enabled={confirmDelete} onChange={() => setConfirmDelete(!confirmDelete)} />
                            </div>
                            <div className="py-4 flex items-center justify-between">
                                <div>
                                    <p className="font-medium">Automatically Update Last Contact</p>
                                    <p className="text-sm text-gray-400">Update contact date when customer information is edited</p>
                                </div>
                                <Toggle enabled={autoUpdateContact} onChange={() => setAutoUpdateContact(!autoUpdateContact)} />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Security */}
                <section className="bg-white/5 border border-gray-800 rounded-xl">
                    <div className="px-6 py-5 border-b border-gray-800">
                        <h3 className="text-lg font-semibold">Security</h3>
                        <p className="text-sm text-gray-400 mt-1">Protect your CRM account</p>
                    </div>
                    <div className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Two-Factor Authentication</p>
                                <p className="text-sm text-gray-400">Add an extra layer of security to your account</p>
                            </div>
                            <Toggle enabled={twoFactor} onChange={() =>setTwoFactor(!twoFactor)}/>
                        </div>
                        <div className="border-t border-gray-800 mt-5 pt-5">
                            <button onClick={() =>setShowPasswordForm(!showPasswordForm)}
                                className="px-4 py-2 rounded-lg border border-gray-700 hover:bg-white/10"
                            >
                                {showPasswordForm? "Cancel": "Change Password"}
                            </button>
                        </div>
                        {showPasswordForm && (
                            <div className="mt-5 p-5 rounded-lg bg-black/20 border border-gray-800 space-y-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Current Password</label>
                                    <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)}
                                        className="w-full bg-black/20 border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-[#00FFFF]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">New Password</label>
                                    <input type="password" value={newPassword}
                                        onChange={(e) =>setNewPassword(e.target.value)}
                                        className="w-full bg-black/20 border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-[#00FFFF]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Confirm New Password</label>
                                    <input type="password" value={confirmPassword}
                                        onChange={(e) =>setConfirmPassword(e.target.value)}
                                        className="w-full bg-black/20 border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-[#00FFFF]"
                                    />
                                </div>
                                <button onClick={handlePasswordChange}
                                    className="px-5 py-3 rounded-lg bg-[#00FFFF] text-black font-semibold hover:opacity-80"
                                >
                                    Update Password
                                </button>
                            </div>
                        )}
                    </div>
                </section>
                
                {/* Data Management */}
                <section className="bg-white/5 border border-gray-800 rounded-xl">
                    <div className="px-6 py-5 border-b border-gray-800">
                        <h3 className="text-lg font-semibold">Data Management</h3>
                        <p className="text-sm text-gray-400 mt-1">Manage your CRM data</p>
                    </div>
                    <div className="p-6 flex flex-col md:flex-row gap-3">
                        <button onClick={() => alert("Customer export will be available here.")}
                            className="px-5 py-3 rounded-lg border border-gray-700 hover:bg-white/10"
                        >
                            Export Customers
                        </button>
                        <button
                            onClick={() => alert("Customer import will be available here.")}
                            className="px-5 py-3 rounded-lg border border-gray-700 hover:bg-white/10"
                        >
                            Import Customers
                        </button>
                    </div>
                </section>

                {/* Save Settings  */}
                <div className="flex justify-end pb-8">
                    <button onClick={handleSave} className="px-6 py-3 rounded-lg bg-[#00FFFF] text-black font-semibold hover:opacity-80">
                        Save Settings
                    </button>
                </div>
            </div>
        </div>
    );
}
