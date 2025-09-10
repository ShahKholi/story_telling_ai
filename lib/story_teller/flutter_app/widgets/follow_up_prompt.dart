import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../provider/story_provider.dart';


class FollowUpPrompt extends StatelessWidget {
  const FollowUpPrompt({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<StoryProvider>(context);

    return Container(
      margin: const EdgeInsets.only(top: 24),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.amber.withOpacity(0.1),
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: Colors.amber.shade200),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'Would you like another related story?',
            style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
          ),
          const SizedBox(height: 16),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceEvenly,
            children: [
              ElevatedButton(
                onPressed: () => provider.generateAndPlayStory(relatedTo: provider.topic),
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.green,
                  foregroundColor: Colors.white,
                ),
                child: const Text('Yes, please!'),
              ),
              OutlinedButton(
                onPressed: () => provider.dismissFollowUp(),
                child: const Text('No, thank you'),
              ),
            ],
          ),
        ],
      ),
    );
  }
}