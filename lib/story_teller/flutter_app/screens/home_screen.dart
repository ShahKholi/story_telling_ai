import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../provider/story_provider.dart';
import '../widgets/error_dialog.dart';
import '../widgets/follow_up_prompt.dart';
import '../widgets/language_selector.dart';
import '../widgets/story_display.dart';
import '../widgets/voice_selector.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<StoryProvider>(context);

    // Show error dialog when needed
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (provider.errorMessage != null) {
        showDialog(
          context: context,
          builder: (context) => ErrorDialog(
            message: provider.errorMessage!,
            onDismiss: () => provider.clearError(),
          ),
        );
      }
    });

    return Scaffold(
      appBar: AppBar(
        title: const Text('📖 Story Teller'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Topic',
              style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
            ),
            const SizedBox(height: 8),
            TextField(
              decoration: InputDecoration(
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(8),
                ),
                hintText: 'Enter a story topic',
              ),
              onChanged: (value) => provider.setTopic(value),
              controller: TextEditingController(text: provider.topic),
            ),

            const SizedBox(height: 16),

            const LanguageSelector(),

            const SizedBox(height: 16),

            const VoiceSelector(),

            const SizedBox(height: 24),

            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: provider.isLoading
                    ? null
                    : () => provider.generateAndPlayStory(),
                style: ElevatedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(vertical: 12),
                ),
                child: provider.isLoading
                    ? const SizedBox(
                  width: 20,
                  height: 20,
                  child: CircularProgressIndicator(strokeWidth: 2),
                )
                    : const Text('Tell me the story'),
              ),
            ),

            if (provider.storyText.isNotEmpty)
              const StoryDisplay(),

            if (provider.followUpVisible)
              const FollowUpPrompt(),
          ],
        ),
      ),
    );
  }
}