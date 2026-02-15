import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

export default function FiverIBPlatform() {
  const [materials, setMaterials] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Economics");
  const [level, setLevel] = useState("MYP");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("Student");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("All");

  const subjects = [
    "Economics",
    "Mathematics",
    "Biology",
    "Chemistry",
    "Physics",
    "English",
    "Business Management",
    "History",
  ];

  const addMaterial = () => {
    if (!title || !file) return;
    const newMaterial = {
      id: Date.now(),
      title,
      subject,
      level,
      description,
      fileName: file.name,
      paid: level === "DP", // Example: DP content is paid
    };
    setMaterials([newMaterial, ...materials]);
    setTitle("");
    setDescription("");
    setFile(null);
  };

  const filteredMaterials = materials.filter(
    (item) =>
      (item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.subject.toLowerCase().includes(search.toLowerCase())) &&
      (selectedSubject === "All" || item.subject === selectedSubject)
  );

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <Card className="w-full max-w-md rounded-2xl shadow-2xl">
          <CardContent className="p-6 space-y-4">
            <h1 className="text-3xl font-bold text-center">Fiver IB Hub</h1>
            <select
              className="border rounded-xl p-2 w-full"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option>Student</option>
              <option>Teacher</option>
            </select>
            <Input placeholder="Email" />
            <Input placeholder="Password" type="password" />
            <Button
              className="w-full rounded-2xl"
              onClick={() => setIsLoggedIn(true)}
            >
              Login as {role}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-8"
        >
          Fiver IB Hub
        </motion.h1>

        {role === "Teacher" && (
          <Card className="mb-10 shadow-xl rounded-2xl">
            <CardContent className="p-6 grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <select
                className="border rounded-xl p-2"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                {subjects.map((sub) => (
                  <option key={sub}>{sub}</option>
                ))}
              </select>
              <select
                className="border rounded-xl p-2"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option value="MYP">MYP</option>
                <option value="DP">DP</option>
              </select>
              <input
                type="file"
                className="border rounded-xl p-2"
                onChange={(e) => setFile(e.target.files[0])}
              />
              <Textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <div className="md:col-span-2">
                <Button onClick={addMaterial} className="w-full rounded-2xl">
                  Upload Content
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search + Filter */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <Input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="border rounded-xl p-2"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
          >
            <option>All</option>
            {subjects.map((sub) => (
              <option key={sub}>{sub}</option>
            ))}
          </select>
          <Button variant="outline" onClick={() => setIsLoggedIn(false)}>
            Logout
          </Button>
        </div>

        {/* Content Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {filteredMaterials.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className="rounded-2xl shadow-lg hover:shadow-2xl transition">
                <CardContent className="p-4">
                  <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
                  <p className="text-sm text-gray-500 mb-1">
                    {item.level} | {item.subject}
                  </p>
                  <p className="text-sm mb-3">{item.description}</p>
                  {item.paid ? (
                    <Button className="w-full rounded-xl">
                      Unlock for ₹299
                    </Button>
                  ) : (
                    <Button className="w-full rounded-xl">
                      Download {item.fileName}
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Pricing Section */}
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          <Card className="rounded-2xl shadow-xl">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">Free Plan</h2>
              <ul className="space-y-2 text-sm">
                <li>✔ Access to MYP Resources</li>
                <li>✔ Limited Downloads</li>
                <li>✔ Practice Worksheets</li>
              </ul>
              <Button className="mt-4 w-full rounded-2xl">Current Plan</Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-2xl">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">Premium Plan</h2>
              <ul className="space-y-2 text-sm">
                <li>✔ Full DP & MYP Access</li>
                <li>✔ Unlimited Downloads</li>
                <li>✔ Exam Practice Papers</li>
                <li>✔ Assignment Support</li>
              </ul>
              <Button className="mt-4 w-full rounded-2xl">
                Subscribe ₹999/month
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
