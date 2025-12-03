"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Mic, Square } from "lucide-react";

export default function VoicePage() {
  const [recording, setRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);

    audioChunksRef.current = [];

    recorder.ondataavailable = (e) => {
      audioChunksRef.current.push(e.data);
    };

    recorder.onstop = async () => {
      setLoading(true);

      const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });

      const form = new FormData();
      form.append("audio", blob, "recording.webm");

      const res = await fetch("/api/voice", { method: "POST", body: form });
      const data = await res.json();

      setResult(data);
      setLoading(false);
    };

    mediaRecorderRef.current = recorder;
    recorder.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-6">
      <Card className="w-full max-w-xl shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">
            Voice Intent Analyzer
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex items-center justify-center">
            {!recording ? (
              <Button onClick={startRecording} className="gap-2">
                <Mic className="h-5 w-5" />
                Start Recording
              </Button>
            ) : (
              <Button
                variant="destructive"
                onClick={stopRecording}
                className="gap-2"
              >
                <Square className="h-4 w-4" />
                Stop Recording
              </Button>
            )}
          </div>

          {loading && (
            <div className="flex items-center justify-center text-muted-foreground gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              Processing audio…
            </div>
          )}

          {result && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">
                Result JSON
              </p>

              <Textarea
                rows={10}
                className="font-mono text-sm"
                value={JSON.stringify(result, null, 2)}
                readOnly
              />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
