# Examples

Copy one, change the details and send it to Codex.

## A bug that comes and goes

```
$go-fix The order is sometimes created twice. It happens about once a day, always with fast customers.
Use the concurrency-expert agent to look for a race before changing anything.
```

## A slow endpoint

```
$go-fast GET /reports takes 4 seconds. Goal: under 500 ms with 100,000 rows.
```

## Before merging

```
$go-review
$go-secure only the files changed in this branch
```

## A project you have never seen

```
$go-onboard
$go-explain what happens between the click on "Pay" and the email
```

## Before trusting a conclusion

```
$go-doubt You said the leak is in the cache.
```
