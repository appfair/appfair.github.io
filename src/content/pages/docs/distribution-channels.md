---
title: Distribution channels
description: Where App Fair apps can be installed (the Apple App Store, Google Play and the App Fair’s F-Droid repository) and how a release reaches each one.
---

<p class="docs-lead">App Fair apps are available from the Apple App Store, from Google Play, and from an F-Droid repository that the App Fair runs. You submit a release once and the App Fair takes it to all of them.</p>

| Channel | Devices | Where the apps are |
| --- | --- | --- |
| Apple App Store | iPhone and iPad | [The App Fair on the App Store](https://apps.apple.com/developer/the-app-fair-project-inc/id1638877580) |
| Google Play | Android | [The App Fair on Google Play](https://play.google.com/store/apps/developer?id=The+App+Fair+Project) |
| F-Droid | Android, including phones without Google Play | `https://appfair.cloud/fdroid/repo` |

The [catalog at appfair.net](https://appfair.net) lists every app and links to its store pages. The catalog policy names other stores as well. Those are planned and cannot be used yet.

## How a release gets to each channel

A release starts as a catalog pull request, as described in [Releases and updates](/docs/releases/). The App Fair reviews it, builds the app and signs the packages. One approval covers every channel.

| Channel | What the App Fair does | What happens next |
| --- | --- | --- |
| Apple App Store | Submits the iOS build to Apple for review | Apple reviews it, then the App Fair releases the approved version |
| Google Play | Submits the Android build to Google for review | Google reviews it and rolls it out |
| F-Droid | Adds the signed Android package to its repository | No further step. The version is usually listed within minutes |

The two stores review at their own pace. It can take days, and neither one promises a time. A slow review or a rejection at one store does not hold up the other channels.

## Apple App Store

iOS builds are published under the App Fair’s Apple developer account, so you do not need to join the Apple Developer Program yourself. To use this channel, list `apple-app-store` under `ios-uikit` in your catalog file.

Apple reviews every version after the App Fair has approved it. When Apple approves, the App Fair releases the version and it arrives on devices as a normal App Store update. If Apple rejects it, the App Fair passes the reason on to you. Fix the problem in your repository and submit a new release.

## Google Play

Android builds are published under the App Fair’s Google Play developer account, so you do not need a Google developer account either. List `google-play-store` under `android-material` in your catalog file.

Google reviews the build and then rolls it out. There is no separate release step. Play never accepts the same build number twice, so each release needs a higher number than anything uploaded before it. `day metadata --version-bump patch` takes care of that; see [build numbers](/docs/troubleshooting/#build-number) if an upload is refused.

## F-Droid

[F-Droid](https://f-droid.org/) is an app store for Android that carries only free and open-source apps. It gets its apps from repositories, and you can add more of them. The App Fair runs one:

```text
https://appfair.cloud/fdroid/repo
```

Every Android release that the App Fair approves goes into this repository, signed by the App Fair. You do not list it in your catalog file. It also does not wait for Google’s review, which is why a new version usually shows up here first.

This is not the main F-Droid repository at f-droid.org. The F-Droid project builds and signs the apps there itself, and the App Fair does not submit to it. If you want your app there too, you can apply to F-Droid directly.

### Add the repository to a phone

1. Install F-Droid from [f-droid.org](https://f-droid.org/).
2. On the phone, open the [repository page](https://appfair.cloud/fdroid/repo) and tap its link. You can also add it by hand: in F-Droid, open **Settings**, then **Repositories**, add a repository and enter the address above.
3. Refresh F-Droid. The App Fair’s apps now appear in its lists and in search.

F-Droid checks the repository’s signature every time it refreshes. The repository page shows the key’s fingerprint if you want to compare it. Other apps that read F-Droid repositories can use the same address.

### What developers need to know

The F-Droid listing is built from the [store listing](/docs/releases/#store-listing) you already maintain: name, description, icon, screenshots and release notes. You do not write separate metadata for it.

Two things can keep a version out of the repository. The first is the App Fair Publisher. It attaches the signed Android package to your GitHub release, and the repository cannot offer a version without that package, so keep the Publisher’s access to your app repository enabled. The second is the GitHub release itself. Leave it as it is once it is published. Deleting it, replacing its files or moving its tag can make the version disappear.

### Google Play and F-Droid on the same phone

Pick one of the two for each app on a phone. Android only installs an update over a copy signed with the same key. Google Play signs the copies it delivers, so a copy from Play and a copy from the F-Droid repository may not match, and Android then refuses to update one from the other.

To switch, uninstall the app and install it from the other channel. Uninstalling removes the app’s data from that phone. The same applies to a build you made yourself.

## If a version is missing

Look at the catalog pull request first. While it is open, the App Fair has not approved the release and nothing has gone out. [Approval and deployment](/docs/releases/#approval-and-deployment) explains each state.

If the release was approved and a store does not have it, the store is probably still reviewing. When an upload failed outright, report the failed job and its run URL as a [publication problem](https://github.com/appfair/appfair-apps/issues/new?template=publication-problem.yml), and do not submit the same build again. [Retry a failed publication](/docs/releases/#retry-a-failed-publication) explains why.

If the F-Droid repository does not have it, open your GitHub release and look for the Android package that the App Fair attached. The [catalog reference](https://github.com/appfair/appfair-apps/blob/main/CONTRIBUTING.md#release-access) shows how its name differs from that of your own build. If that package is not there, check the App Fair Publisher’s access at `https://github.com/organizations/<token>/settings/installations`, restore it, and mention it in the pull request. If the package is there, refresh F-Droid and give it a few minutes.
