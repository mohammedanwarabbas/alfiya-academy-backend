# Alfiya Academy API Specification
Base URL: /api/v1

---

## AUTH

### Register Student
POST /api/v1/auth/register

Body:
{
  email,
  password,
  firstName,
  lastName,
  country,
  acceptedTermsAt
}

Creates:
- User
- StudentProfile

---

### Login
POST /api/v1/auth/login

Body:
{
  email,
  password
}

Returns:
- JWT (HttpOnly cookie)

---

### Logout
POST /api/v1/auth/logout


---

## STUDENT PROFILE

### Get Profile
GET /api/v1/auth/profile

### Update Profile
PUT /api/v1/auth/profile


---

## CONTENT (Public)

### Get Current Published Course Version
GET /api/v1/content/version

### Get Chapters
GET /api/v1/content/chapters

### Get Lessons By Chapter
GET /api/v1/content/chapters/:chapterId/lessons


---

## VIDEO ACCESS (Protected)

### Get Secure Lesson Video Access
GET /api/v1/video/:lessonId

Flow:
- Verify JWT
- Verify Purchase
- Verify Lesson Unlock
- Generate CloudFront Signed Cookies
- Return m3u8 URL


---

## QUIZ (Protected)

### Get Quiz By Lesson
GET /api/v1/content/lessons/:lessonId/quiz

### Submit Quiz
POST /api/v1/content/lessons/:lessonId/quiz

Body:
{
  answers: []
}

Response:
{
  scorePercent,
  passed
}


---

## PROGRESS

### Get Lesson Progress
GET /api/v1/progress/lesson/:lessonId

### Update Lesson Progress
POST /api/v1/progress/lesson/:lessonId

Body:
{
  watchedSeconds
}


---

## PAYMENT

### Create Payment Intent
POST /api/v1/payment/create-intent

### Stripe Webhook
POST /api/v1/payment/webhook

On success:
- Create UserPurchase
- Bind purchased courseVersionId


---

## CERTIFICATE

### Get Certificate
GET /api/v1/certificate

Eligibility:
- All lessons completed
- All quizzes passed