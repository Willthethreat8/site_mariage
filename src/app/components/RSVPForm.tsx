import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, Heart, CheckCircle, Users } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Textarea } from "./ui/textarea";
import { FloralDivider, FloatingParticles, LeafVine, PulsingHeart, MonogramWatermark } from "./Ornaments";
import { submitRSVP } from "../../lib/submitRSVP";
import type { RSVPFormData } from "../../types";

export function RSVPForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RSVPFormData>({
    defaultValues: {
      attendance: "yes",
      isCouple: "no",
      guestCount: "0",
    },
  });

  const attendance = watch("attendance");
  const isCouple = watch("isCouple");

  const onSubmit = async (data: RSVPFormData) => {
    setIsLoading(true);
    setError("");
    try {
      await submitRSVP(data);
      setSubmitted(true);
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="rsvp" className="py-24 px-6 bg-white">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-lg mx-auto text-center"
        >
          <div className="p-12 bg-[#f0f4fa] border border-[#d0daea] rounded-lg">
            <CheckCircle className="w-16 h-16 text-[#4a6fa5] mx-auto mb-6" />
            <h3
              className="text-3xl text-[#1a2e4a] mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 600,
              }}
            >
              Merci pour votre réponse !
            </h3>
            <p
              className="text-[#5a6a7a] mb-6"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 300,
              }}
            >
              Nous avons bien reçu votre confirmation.
            </p>
            <Heart className="w-8 h-8 text-[#4a6fa5] fill-[#4a6fa5] mx-auto" />
            <p
              className="text-[#4a6fa5] mt-4 italic"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              À très bientôt pour célébrer ensemble !
            </p>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="rsvp" className="relative py-24 px-6 bg-white overflow-hidden">
      {/* Subtle cross pattern */}
      <div className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(#4a6fa5 1px, transparent 1px), linear-gradient(90deg, #4a6fa5 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        }}
      />
      <FloatingParticles count={6} color="#4a6fa5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <MonogramWatermark />
      </div>
      <div className="max-w-2xl mx-auto relative z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p
            className="text-[#4a6fa5] text-sm tracking-[0.3em] uppercase mb-4"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 500,
            }}
          >
            Répondez avant le 15 juin 2026
          </p>
          <h2
            className="text-4xl md:text-5xl text-[#1a2e4a] mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 600,
            }}
          >
            Confirmez votre présence
          </h2>
          <div className="flex items-center justify-center gap-2">
            <LeafVine className="opacity-60" />
            <PulsingHeart className="mx-2 opacity-50" />
            <LeafVine className="opacity-60" flip />
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="bg-[#f0f4fa] border border-[#d0daea] rounded-lg p-8 md:p-10">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Nom et Prénom */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="firstName"
                    className="text-[#1a2e4a] text-sm tracking-wide"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 500,
                    }}
                  >
                    Prénom <span className="text-[#4a6fa5]">*</span>
                  </Label>
                  <Input
                    id="firstName"
                    {...register("firstName", {
                      required: "Le prénom est requis",
                    })}
                    className="bg-white border-[#d0daea] focus:border-[#4a6fa5] focus:ring-[#4a6fa5]/20 rounded-md py-3"
                    placeholder="Votre prénom"
                  />
                  {errors.firstName && (
                    <p className="text-red-500 text-xs">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="lastName"
                    className="text-[#1a2e4a] text-sm tracking-wide"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 500,
                    }}
                  >
                    Nom <span className="text-[#4a6fa5]">*</span>
                  </Label>
                  <Input
                    id="lastName"
                    {...register("lastName", {
                      required: "Le nom est requis",
                    })}
                    className="bg-white border-[#d0daea] focus:border-[#4a6fa5] focus:ring-[#4a6fa5]/20 rounded-md py-3"
                    placeholder="Votre nom"
                  />
                  {errors.lastName && (
                    <p className="text-red-500 text-xs">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Email et Téléphone */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-[#1a2e4a] text-sm tracking-wide"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 500,
                    }}
                  >
                    Email <span className="text-[#4a6fa5]">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email", {
                      required: "L'email est requis",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Email invalide",
                      },
                    })}
                    className="bg-white border-[#d0daea] focus:border-[#4a6fa5] focus:ring-[#4a6fa5]/20 rounded-md py-3"
                    placeholder="votre@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="phone"
                    className="text-[#1a2e4a] text-sm tracking-wide"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 500,
                    }}
                  >
                    Téléphone <span className="text-[#4a6fa5]">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    {...register("phone", {
                      required: "Le numéro est requis",
                    })}
                    className="bg-white border-[#d0daea] focus:border-[#4a6fa5] focus:ring-[#4a6fa5]/20 rounded-md py-3"
                    placeholder="06 12 34 56 78"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Présence */}
              <div className="space-y-3">
                <Label
                  className="text-[#1a2e4a] text-sm tracking-wide"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 500,
                  }}
                >
                  Serez-vous présent(e) ?{" "}
                  <span className="text-[#4a6fa5]">*</span>
                </Label>
                <RadioGroup
                  defaultValue="yes"
                  onValueChange={(value) => {
                    register("attendance").onChange({
                      target: { value, name: "attendance" },
                    });
                  }}
                  className="grid grid-cols-2 gap-4"
                >
                  <div className="flex items-center gap-3 bg-white p-4 rounded-md border border-[#d0daea] cursor-pointer hover:border-[#4a6fa5] transition-colors">
                    <RadioGroupItem
                      value="yes"
                      id="yes"
                      className="border-[#4a6fa5] text-[#4a6fa5]"
                    />
                    <Label
                      htmlFor="yes"
                      className="cursor-pointer text-[#1a2e4a]"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 400,
                      }}
                    >
                      Oui, avec joie !
                    </Label>
                  </div>
                  <div className="flex items-center gap-3 bg-white p-4 rounded-md border border-[#d0daea] cursor-pointer hover:border-[#4a6fa5] transition-colors">
                    <RadioGroupItem
                      value="no"
                      id="no"
                      className="border-[#4a6fa5] text-[#4a6fa5]"
                    />
                    <Label
                      htmlFor="no"
                      className="cursor-pointer text-[#1a2e4a]"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 400,
                      }}
                    >
                      Non, désolé(e)
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Conditional fields when attending */}
              {attendance === "yes" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="space-y-6"
                >
                  {/* Couple indication */}
                  <div className="space-y-3">
                    <Label
                      className="text-[#1a2e4a] text-sm tracking-wide flex items-center gap-2"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 500,
                      }}
                    >
                      <Users className="w-4 h-4 text-[#4a6fa5]" />
                      Vous confirmez en tant que couple ?
                    </Label>
                    <RadioGroup
                      defaultValue="no"
                      onValueChange={(value) => {
                        register("isCouple").onChange({
                          target: { value, name: "isCouple" },
                        });
                      }}
                      className="grid grid-cols-2 gap-4"
                    >
                      <div className="flex items-center gap-3 bg-white p-4 rounded-md border border-[#d0daea] cursor-pointer hover:border-[#4a6fa5] transition-colors">
                        <RadioGroupItem
                          value="yes"
                          id="couple-yes"
                          className="border-[#4a6fa5] text-[#4a6fa5]"
                        />
                        <Label
                          htmlFor="couple-yes"
                          className="cursor-pointer text-[#1a2e4a]"
                          style={{
                            fontFamily: "'Montserrat', sans-serif",
                            fontWeight: 400,
                          }}
                        >
                          Oui, nous sommes un couple
                        </Label>
                      </div>
                      <div className="flex items-center gap-3 bg-white p-4 rounded-md border border-[#d0daea] cursor-pointer hover:border-[#4a6fa5] transition-colors">
                        <RadioGroupItem
                          value="no"
                          id="couple-no"
                          className="border-[#4a6fa5] text-[#4a6fa5]"
                        />
                        <Label
                          htmlFor="couple-no"
                          className="cursor-pointer text-[#1a2e4a]"
                          style={{
                            fontFamily: "'Montserrat', sans-serif",
                            fontWeight: 400,
                          }}
                        >
                          Non, je viens seul(e)
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Partner name if couple */}
                  {isCouple === "yes" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="space-y-2"
                    >
                      <Label
                        htmlFor="partnerName"
                        className="text-[#1a2e4a] text-sm tracking-wide"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontWeight: 500,
                        }}
                      >
                        Nom complet de votre conjoint(e)
                      </Label>
                      <Input
                        id="partnerName"
                        {...register("partnerName")}
                        className="bg-white border-[#d0daea] focus:border-[#4a6fa5] focus:ring-[#4a6fa5]/20 rounded-md py-3"
                        placeholder="Prénom et nom de votre conjoint(e)"
                      />
                    </motion.div>
                  )}

                  {/* Guest count */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="guestCount"
                      className="text-[#1a2e4a] text-sm tracking-wide"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 500,
                      }}
                    >
                      Nombre d'accompagnants
                    </Label>
                    <Input
                      id="guestCount"
                      type="number"
                      min="0"
                      {...register("guestCount")}
                      className="bg-white border-[#d0daea] focus:border-[#4a6fa5] focus:ring-[#4a6fa5]/20 rounded-md py-3"
                      placeholder="0"
                    />
                    <p
                      className="text-[#5a6a7a] text-xs italic"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      Sans vous compter (enfants inclus)
                    </p>
                  </div>

                  {/* Allergies */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="allergies"
                      className="text-[#1a2e4a] text-sm tracking-wide"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 500,
                      }}
                    >
                      Allergies ou restrictions alimentaires
                    </Label>
                    <Textarea
                      id="allergies"
                      {...register("allergies")}
                      className="bg-white border-[#d0daea] focus:border-[#4a6fa5] focus:ring-[#4a6fa5]/20 rounded-md min-h-20"
                      placeholder="Indiquez vos allergies (optionnel)"
                    />
                  </div>

                  {/* Message libre */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="message"
                      className="text-[#1a2e4a] text-sm tracking-wide"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 500,
                      }}
                    >
                      Un petit mot pour les mariés 💌
                    </Label>
                    <Textarea
                      id="message"
                      {...register("message")}
                      className="bg-white border-[#d0daea] focus:border-[#4a6fa5] focus:ring-[#4a6fa5]/20 rounded-md min-h-28"
                      placeholder="Partagez un mot d'amour, un souvenir ou une bénédiction..."
                    />
                  </div>
                </motion.div>
              )}

              {/* Error message */}
              {error && (
                <p className="text-red-500 text-sm text-center" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  {error}
                </p>
              )}

              {/* Submit */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#4a6fa5] hover:bg-[#3a5f95] text-white py-6 rounded-md tracking-wide transition-colors text-base cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 500,
                }}
              >
                {isLoading ? (
                  <>
                    <svg className="w-4 h-4 mr-2 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Envoyer ma réponse
                  </>
                )}
              </Button>
            </form>
          </div>

          <div className="mt-10">
            <FloralDivider className="mx-auto" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
